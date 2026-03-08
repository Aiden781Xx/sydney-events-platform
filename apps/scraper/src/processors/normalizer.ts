import type { RawScrapedEvent } from '../types/scraper.types.js';

type Source = 'eventbrite' | 'humanitix' | 'timeout' | 'facebook';

export const normalizer = {
  normalize(
    events: RawScrapedEvent[],
    source: Source
  ): Array<RawScrapedEvent & { source: Source }> {
    return events.map((e) => ({
      ...e,
      source,
      startDate: typeof e.startDate === 'string' ? new Date(e.startDate) : e.startDate,
    }));
  },
};
