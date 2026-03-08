import type { ScraperConfig } from '../types/scraper.types.js';

export const SITES: ScraperConfig[] = [
  {
    name: 'eventbrite',
    url: 'https://www.eventbrite.com.au/d/australia--sydney/',
    adapter: 'eventbrite',
    schedule: '0 */6 * * *',
  },
  {
    name: 'humanitix',
    url: 'https://www.humanitix.com/au/events',
    adapter: 'humanitix',
    schedule: '0 */6 * * *',
  },
  {
    name: 'timeout',
    url: 'https://www.timeout.com/sydney/things-to-do',
    adapter: 'timeout',
    schedule: '0 */12 * * *',
  },
  {
    name: 'facebook',
    url: 'https://www.facebook.com/events/explore/sydney',
    adapter: 'facebook',
    schedule: '0 */6 * * *',
  },
];
