# Scraping Guide

## Architecture

- **Engines:** Puppeteer (JS rendering), Cheerio (HTML parsing)
- **Adapters:** One per site (Eventbrite, Humanitix, Timeout, Facebook)
- **Processors:** Normalizer, Deduplicator, Change detector
- **Queue:** BullMQ (Redis-backed)

## Running the Scraper

```bash
cd apps/scraper
npm run scrape           # Scrape all sites
npm run scrape eventbrite # Scrape single site
```

## Adding a New Site

1. Add config in `config/sites.ts`
2. Create adapter in `scrapers/adapters/<name>.adapter.ts`
3. Register adapter in `orchestrators.ts`
