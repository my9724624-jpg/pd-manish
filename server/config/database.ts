// Removed unused Pool import
import { logger } from './logger.js';
import mongoose from 'mongoose';

// Commenting out PostgreSQL connection for MongoDB
/*
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test connection
pool.connect((err, client, done) => {
  if (err) {
    logger.error('Error connecting to database:', err);
  } else {
    logger.info('Connected to PostgreSQL database');
    done();
  }
});

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),
  getClient: () => pool.connect(),
};
*/

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }
    logger.info(`Attempting to connect to MongoDB with URI: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    logger.info('Connected to MongoDB');
  } catch (err) {
    logger.error('Error connecting to MongoDB:', err);
    process.exit(1);
  }
};

export { connectDB };