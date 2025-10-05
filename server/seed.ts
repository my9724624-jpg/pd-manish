import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import AdminUser from './models/AdminUser.js';
import Service from './models/Service.js';
import dotenv from 'dotenv';
import { logger } from './config/logger.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

// Fallback for development if .env file loading fails
if (!process.env.MONGO_URI && process.env.NODE_ENV !== 'production') {
  process.env.MONGO_URI = 'mongodb://localhost:27017/ai-solution-portal';
}

const seedAdminUser = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(mongoUri);
    logger.info('Connected to MongoDB for seeding');

    const email = 'admin@jobhuntpro.com';
    const password = 'password123'; // Default password

    const existingAdmin = await AdminUser.findOne({ email });

    if (existingAdmin) {
      logger.info('Admin user already exists. Skipping seed.');
    } else {
      const salt = await bcrypt.genSalt(10);
      const password_hash = await bcrypt.hash(password, salt);

      const newAdmin = new AdminUser({
        email,
        password_hash,
        name: 'Admin User',
        role: 'superadmin',
        is_active: true,
      });

      await newAdmin.save();
      logger.info('Default admin user created successfully.');
    }
  } catch (error) {
    logger.error('Error seeding admin user:', error);
    process.exit(1);
  }
};

const seedDefaultServices = async () => {
  try {
    const defaultServices = [
      {
        id: 'ai-job-matching',
        title: 'AI-Powered Job Matching',
        description: 'Our intelligent algorithms analyze your profile and match you with the most relevant job opportunities based on your skills, experience, and career goals.',
        features: [
          'Personalized job recommendations',
          'Real-time market insights',
          'Skill gap analysis',
          'Career path suggestions'
        ],
        icon: 'Bot',
        status: 'published',
        order: 1
      },
      {
        id: 'automated-applications',
        title: 'Automated Application Process',
        description: 'Save hours each week with our automated application system that fills out forms, tailors resumes, and submits applications on your behalf.',
        features: [
          'One-click application submissions',
          'Customized cover letters',
          'Resume optimization',
          'Application tracking dashboard'
        ],
        icon: 'Zap',
        status: 'published',
        order: 2
      },
      {
        id: 'smart-follow-up',
        title: 'Smart Follow-Up System',
        description: 'Never miss an opportunity with our automated follow-up system that keeps you connected with recruiters and hiring managers.',
        features: [
          'Automated email sequences',
          'Interview scheduling',
          'Status updates',
          'Relationship management'
        ],
        icon: 'Mail',
        status: 'published',
        order: 3
      },
      {
        id: 'performance-analytics',
        title: 'Performance Analytics',
        description: 'Track your job search progress with detailed analytics and insights to optimize your strategy and improve your success rate.',
        features: [
          'Application success metrics',
          'Response rate tracking',
          'Time-to-hire analysis',
          'Market trend reports'
        ],
        icon: 'BarChart3',
        status: 'published',
        order: 4
      }
    ];

    for (const serviceData of defaultServices) {
      const existingService = await Service.findOne({ id: serviceData.id });
      
      if (existingService) {
        logger.info(`Service ${serviceData.id} already exists. Skipping.`);
      } else {
        const newService = new Service(serviceData);
        await newService.save();
        logger.info(`Service ${serviceData.id} created successfully.`);
      }
    }
  } catch (error) {
    logger.error('Error seeding services:', error);
  }
};

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(mongoUri);
    logger.info('Connected to MongoDB for seeding');

    // Seed admin user
    await seedAdminUser();
    
    // Seed default services
    await seedDefaultServices();
    
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    logger.info('Disconnected from MongoDB seeding');
  }
};

seedDatabase();