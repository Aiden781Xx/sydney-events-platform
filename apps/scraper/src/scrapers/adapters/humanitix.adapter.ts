import type { RawScrapedEvent } from '../../types/scraper.types.js';
import { scrapeWithPuppeteer } from '../engines/puppeteer.engine.js';
import { loadCheerio } from '../engines/cheerio.engine.js';

export async function scrapeHumanitix(url: string): Promise<RawScrapedEvent[]> {
  const html = await scrapeWithPuppeteer(url);
  const $ = loadCheerio(html);
  const events: RawScrapedEvent[] = [];

  $('[data-testid="event-card"], .event-card, a[href*="/events/"]').each((_, el) => {
    const $el = $(el);
    const title = $el.find('h2, h3, h4').first().text().trim();
    const link = $el.attr('href') || $el.find('a').first().attr('href');
    const img = $el.find('img').first().attr('src');

    if (title && link) {
      events.push({
        externalId: link?.match(/\/events\/([^/?]+)/)?.[1],
        title,
        url: link?.startsWith('http') ? link : `https://www.humanitix.com${link}`,
        imageUrl: img || undefined,
        startDate: new Date(),
      });
    }
  });

  return events;
}
