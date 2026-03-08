import { SITES } from '../config/sites.js';
import { runScrape } from './orchestrator.js';
import { logger } from '../utils/logger.js';

export function startScheduler(): void {
  logger.info('Scheduler not yet implemented - use cron or BullMQ in production');
  SITES.forEach((site) => {
    logger.info(`Scheduled ${site.name} at ${site.schedule}`);
  });
}
