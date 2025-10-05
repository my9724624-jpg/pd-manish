// Worker temporarily disabled until Redis is available and database migration is complete
// This file contains PostgreSQL code that needs to be migrated to MongoDB

import { logger } from './config/logger.js';

logger.info('Background worker is temporarily disabled');
logger.info('Reasons:');
logger.info('1. Redis server is not running (port 6379)');
logger.info('2. Worker code needs migration from PostgreSQL to MongoDB');
logger.info('Job processing will be handled synchronously when Redis and MongoDB migration is complete');

// Keep the process alive
setInterval(() => {
  logger.debug('Worker process is running (disabled mode)');
}, 60000); // Log every minute