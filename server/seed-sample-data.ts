import mongoose from 'mongoose';
import Contact from './models/Contact.js';
import JobHunt from './models/JobHunt.js';
import Article from './models/Article.js';
import Testimonial from './models/Testimonial.js';
import dotenv from 'dotenv';
import { logger } from './config/logger.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const seedSampleData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(mongoUri);
    logger.info('Connected to MongoDB for seeding sample data');

    // Clear existing data
    await Contact.deleteMany({});
    await JobHunt.deleteMany({});
    await Article.deleteMany({});
    await Testimonial.deleteMany({});

    // Create sample contacts
    const sampleContacts = [
      {
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '+1-555-0123',
        company: 'Tech Corp',
        position: 'Software Engineer',
        experience: '5 years',
        skills: 'React, Node.js, Python',
        message: 'Looking for senior developer position',
        status: 'new',
        priority: 'high'
      },
      {
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        phone: '+1-555-0124',
        company: 'Design Studio',
        position: 'UI/UX Designer',
        experience: '3 years',
        skills: 'Figma, Adobe Creative Suite, HTML/CSS',
        message: 'Interested in remote design opportunities',
        status: 'processing',
        priority: 'medium'
      },
      {
        name: 'Mike Chen',
        email: 'mike.chen@email.com',
        phone: '+1-555-0125',
        company: 'StartupXYZ',
        position: 'Product Manager',
        experience: '7 years',
        skills: 'Agile, Scrum, Product Strategy',
        message: 'Seeking product leadership role',
        status: 'completed',
        priority: 'high'
      },
      {
        name: 'Emily Davis',
        email: 'emily.davis@email.com',
        phone: '+1-555-0126',
        company: 'Marketing Agency',
        position: 'Digital Marketing Specialist',
        experience: '4 years',
        skills: 'SEO, SEM, Social Media',
        message: 'Looking for growth marketing role',
        status: 'new',
        priority: 'medium'
      },
      {
        name: 'Alex Rodriguez',
        email: 'alex.r@email.com',
        phone: '+1-555-0127',
        company: 'Finance Corp',
        position: 'Data Analyst',
        experience: '2 years',
        skills: 'SQL, Python, Tableau',
        message: 'Interested in data science positions',
        status: 'processing',
        priority: 'low'
      }
    ];

    const contacts = await Contact.insertMany(sampleContacts);
    logger.info(`Created ${contacts.length} sample contacts`);

    // Create sample AI solutions
    const jobHunts = await JobHunt.insertMany([
      {
        contact_id: contacts[0]._id,
        status: 'pending',
        priority: 'high',
        progress: 0,
        notes: 'Initial consultation completed'
      },
      {
        contact_id: contacts[1]._id,
        status: 'in_progress',
        priority: 'medium',
        progress: 60,
        notes: 'Portfolio review in progress',
        job_applications: [
          {
            company: 'Design Co',
            position: 'Senior UI Designer',
            applied_at: new Date(),
            status: 'applied',
            notes: 'Applied via LinkedIn'
          }
        ]
      },
      {
        contact_id: contacts[2]._id,
        status: 'completed',
        priority: 'high',
        progress: 100,
        notes: 'Successfully placed at TechCorp',
        completed_at: new Date()
      }
    ]);

    logger.info(`Created ${jobHunts.length} sample AI solutions`);

    // Create sample articles
    const articles = await Article.insertMany([
      {
        title: '10 Tips for Landing Your Dream Job',
        slug: '10-tips-landing-dream-job',
        content: 'Comprehensive guide to AI solution success...',
        excerpt: 'Learn the essential strategies for AI solution success',
        tags: ['career', 'ai-solutions', 'tips'],
        category: 'Career Advice',
        author: 'Admin',
        status: 'published',
        published_at: new Date(),
        views: 150,
        likes: 25
      },
      {
        title: 'Building a Strong Professional Network',
        slug: 'building-strong-professional-network',
        content: 'Networking strategies that actually work...',
        excerpt: 'Master the art of professional networking',
        tags: ['networking', 'career', 'professional'],
        category: 'Career Advice',
        author: 'Admin',
        status: 'published',
        published_at: new Date(),
        views: 89,
        likes: 12
      }
    ]);

    logger.info(`Created ${articles.length} sample articles`);

    // Create sample testimonials
    const testimonials = await Testimonial.insertMany([
      {
        name: 'John Smith',
        position: 'Software Engineer',
        company: 'TechCorp',
        content: 'The AI solution service helped me find my ideal opportunities in just 2 weeks!',
        rating: 5,
        status: 'approved',
        featured: true
      },
      {
        name: 'Sarah Johnson',
        position: 'UI/UX Designer',
        company: 'Design Studio',
        content: 'Professional and efficient service. Highly recommended!',
        rating: 5,
        status: 'approved',
        featured: true
      }
    ]);

    logger.info(`Created ${testimonials.length} sample testimonials`);

    logger.info('Sample data seeding completed successfully!');

  } catch (error) {
    logger.error('Error seeding sample data:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    logger.info('Disconnected from MongoDB');
  }
};

seedSampleData();

