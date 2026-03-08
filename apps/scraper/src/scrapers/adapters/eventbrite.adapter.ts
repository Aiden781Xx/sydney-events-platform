import type { RawScrapedEvent } from '../../types/scraper.types.js';
import { scrapeWithPuppeteer } from '../engines/puppeteer.engine.js';
import { loadCheerio } from '../engines/cheerio.engine.js';

export async function scrapeEventbrite(url: string): Promise<RawScrapedEvent[]> {
  const html = await scrapeWithPuppeteer(url);
  const $ = loadCheerio(html);
  const events: RawScrapedEvent[] = [];

  $('[data-testid="event-card"], .event-card, [class*="EventCard"]').each((_, el) => {
    const $el = $(el);
    const title = $el.find('h2, h3, [class*="title"]').first().text().trim();
    const link = $el.find('a[href*="/e/"]').first().attr('href');
    const img = $el.find('img').first().attr('src');
    const dateText = $el.find('[class*="date"], time').first().text().trim();

    if (title) {
      events.push({
        externalId: link?.match(/\/e\/([^/?]+)/)?.[1],
        title,
        url: link?.startsWith('http') ? link : `https://www.eventbrite.com.au${link || ''}`,
        imageUrl: img || undefined,
        startDate: parseDate(dateText) || new Date(),
        organizer: $el.find('[class*="organizer"]').first().text().trim() || undefined,
      });
    }
  });

  return events;
}

function parseDate(str: string): Date | null {
  if (!str) return null;
  const d = new Date(str);
  return isNaN(d.getTime()) ? null : d;
}
