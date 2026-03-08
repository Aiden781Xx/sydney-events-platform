import { SITES } from '../config/sites.js';
import { scrapeEventbrite } from './adapters/eventbrite.adapter.js';
import { scrapeHumanitix } from './adapters/humanitix.adapter.js';
import { scrapeTimeout } from './adapters/timeout.adapter.js';
import { scrapeFacebook } from './adapters/facebook.adapter.js';
import { normalizer } from '../processors/normalizer.js';
import { deduplicator } from '../processors/deduplicator.js';
import { connectDB, EventModel, ScrapingLogModel } from '../database/index.js';
import { logger } from '../utils/logger.js';

const ADAPTERS: Record<string, (url: string) => Promise<import('../types/scraper.types.js').RawScrapedEvent[]>> = {
  eventbrite: scrapeEventbrite,
  humanitix: scrapeHumanitix,
  timeout: scrapeTimeout,
  facebook: scrapeFacebook,
};

export async function runScrape(siteName?: string): Promise<void> {
  const sites = siteName ? SITES.filter((s) => s.name === siteName) : SITES;

  for (const site of sites) {
    const start = Date.now();
    try {
      const adapter = ADAPTERS[site.adapter];
      if (!adapter) {
        logger.warn(`No adapter for ${site.adapter}`);
        continue;
      }

      logger.info(`Scraping ${site.name}...`);
      const raw = await adapter(site.url);
      const normalized = normalizer.normalize(raw, site.adapter as 'eventbrite' | 'humanitix' | 'timeout' | 'facebook');
      const { created, updated } = await deduplicator.upsert(normalized);

      await ScrapingLogModel.create({
        source: site.name,
        status: 'success',
        eventsFound: raw.length,
        eventsCreated: created,
        eventsUpdated: updated,
        durationMs: Date.now() - start,
      });

      logger.info(`${site.name}: found ${raw.length}, created ${created}, updated ${updated}`);
    } catch (err) {
      logger.error(`${site.name} failed:`, err);
      await connectDB();
      await ScrapingLogModel.create({
        source: site.name,
        status: 'failed',
        eventsFound: 0,
        eventsCreated: 0,
        eventsUpdated: 0,
        errors: [err instanceof Error ? err.message : String(err)],
        durationMs: Date.now() - start,
      });
    }
  }
}
