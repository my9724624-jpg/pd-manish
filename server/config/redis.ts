import { Redis } from 'ioredis';
import dotenv from 'dotenv';
import { logger } from './logger.js';

dotenv.config();

// Create Redis connection with error handling
let redis: Redis | null = null;

try {
  redis = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
    password: process.env.REDIS_PASSWORD,
    connectTimeout: 5000,
    lazyConnect: true, // Don't connect immediately
    enableReadyCheck: false,
    maxRetriesPerRequest: null,
  });

  // Handle connection events
  redis.on('error', (err) => {
    logger.warn('Redis connection error (job queues disabled):', err.message);
  });

  redis.on('connect', () => {
    logger.info('Connected to Redis');
  });

  redis.on('ready', () => {
    logger.info('Redis is ready');
  });

} catch (error) {
  logger.warn('Redis initialization failed - job queues will be disabled:', error);
  redis = null;
}

export { redis };

export const redisConfig = {
  connection: redis,
};