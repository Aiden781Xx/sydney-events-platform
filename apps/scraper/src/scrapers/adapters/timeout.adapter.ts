import type { RawScrapedEvent } from '../../types/scraper.types.js';
import { scrapeWithPuppeteer } from '../engines/puppeteer.engine.js';
import { loadCheerio } from '../engines/cheerio.engine.js';

export async function scrapeTimeout(url: string): Promise<RawScrapedEvent[]> {
  const html = await scrapeWithPuppeteer(url);
  const $ = loadCheerio(html);
  const events: RawScrapedEvent[] = [];

  $('.card, article, [class*="EventCard"]').each((_, el) => {
    const $el = $(el);
    const title = $el.find('h2, h3, [class*="title"]').first().text().trim();
    const link = $el.find('a').first().attr('href');

    if (title) {
      events.push({
        title,
        url: link?.startsWith('http') ? link : `https://www.timeout.com${link || ''}`,
        imageUrl: $el.find('img').first().attr('src') || undefined,
        startDate: new Date(),
      });
    }
  });

  return events;
}
