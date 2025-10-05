import { db } from './config/database.js';
// This file is deprecated - the system has migrated from PostgreSQL to MongoDB
// Database schema is now handled by Mongoose models in the /models directory
// Use npm run seed to initialize the database with default data

import { logger } from './config/logger.js';

logger.info('Migration script is deprecated. The system now uses MongoDB with Mongoose.');
logger.info('Please use "npm run seed" to initialize the database.');

process.exit(0);
