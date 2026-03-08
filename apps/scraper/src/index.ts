import { runScrape } from './scrapers/orchestrator.js';
import { startScheduler } from './scrapers/scheduler.js';
import { logger } from './utils/logger.js';

const siteArg = process.argv[2];

if (siteArg) {
  runScrape(siteArg).then(() => process.exit(0)).catch((err) => {
    logger.error('Scrape failed', err);
    process.exit(1);
  });
} else {
  runScrape()
    .then(() => {
      startScheduler();
    })
    .catch((err) => {
      logger.error('Scrape failed', err);
      process.exit(1);
    });
}
