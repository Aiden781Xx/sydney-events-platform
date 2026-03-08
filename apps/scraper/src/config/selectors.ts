export const SELECTORS: Record<string, Record<string, string>> = {
  eventbrite: {
    eventCard: '[data-testid="event-card"]',
    title: 'h2',
    link: 'a[href*="/e/"]',
  },
  humanitix: {
    eventCard: '[data-testid="event-card"]',
    title: 'h3',
    link: 'a',
  },
  timeout: {
    eventCard: '.card',
    title: '.card-title',
    link: 'a',
  },
  facebook: {
    eventCard: '[role="article"]',
    title: 'span',
    link: 'a[href*="/events/"]',
  },
};
