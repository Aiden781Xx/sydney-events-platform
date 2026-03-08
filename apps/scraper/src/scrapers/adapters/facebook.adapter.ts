import type { RawScrapedEvent } from '../../types/scraper.types.js';
import { scrapeWithPuppeteer } from '../engines/puppeteer.engine.js';
import { loadCheerio } from '../engines/cheerio.engine.js';

export async function scrapeFacebook(url: string): Promise<RawScrapedEvent[]> {
  const html = await scrapeWithPuppeteer(url);
  const $ = loadCheerio(html);
  const events: RawScrapedEvent[] = [];

  $('[role="article"]').each((_, el) => {
    const $el = $(el);
    const link = $el.find('a[href*="/events/"]').first().attr('href');
    const title = $el.find('span').first().text().trim();

    if (title && link && title.length > 3) {
      events.push({
        externalId: link?.match(/\/events\/(\d+)/)?.[1],
        title,
        url: link?.startsWith('http') ? link : `https://www.facebook.com${link}`,
        startDate: new Date(),
      });
    }
  });

  return events;
}
