import { fileURLToPath } from 'url';
import { dirname } from 'path';
import dotenv from 'dotenv';
import { connectDB } from './server/config/database.ts';
import Testimonial from './server/models/Testimonial.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: __dirname + '/.env' });

async function seedTestimonials() {
  try {
    // Connect to database
    await connectDB();
    
    // Clear existing testimonials
    await Testimonial.deleteMany({});
    
    // Create sample approved testimonials
    const testimonials = [
      {
        name: 'Sarah Johnson',
        position: 'Senior Software Engineer',
        company: 'Tech Innovations Inc.',
        content: 'AiSolutionPro completely transformed my opportunity search experience. Within two weeks, I received 12 relevant matches and landed my ideal position at a Fortune 500 company. The AI matching was incredibly accurate!',
        rating: 5,
        status: 'approved',
        featured: true
      },
      {
        name: 'Michael Chen',
        position: 'Software Engineer',
        company: 'DataFlow Solutions',
        content: 'As a software engineer, I was overwhelmed by the number of platforms and applications. AiSolutionPro automated everything and delivered exactly the kind of opportunities I was looking for. Highly recommended!',
        rating: 5,
        status: 'approved',
        featured: false
      },
      {
        name: 'Emily Rodriguez',
        position: 'Product Manager',
        company: 'Creative Design Studio',
        content: 'The personalized matches were spot-on. I appreciated how the AI understood my preferences and only sent me quality opportunities. It saved me hours of searching and filtering.',
        rating: 5,
        status: 'approved',
        featured: false
      }
    ];
    
    // Insert testimonials
    const inserted = await Testimonial.insertMany(testimonials);
    console.log(`Inserted ${inserted.length} testimonials`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

seedTestimonials();