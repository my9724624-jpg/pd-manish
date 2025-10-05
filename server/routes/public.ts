import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import Article from '../models/Article.js';
import Testimonial from '../models/Testimonial.js';
import Event from '../models/Event.js';
import Portfolio from '../models/Portfolio.js';
import Feedback from '../models/Feedback.js';
import Service from '../models/Service.js';
import { logger } from '../config/logger.js';

const router = express.Router();

// Get services
router.get('/services', async (req, res) => {
  try {
    const services = await Service.find({ status: 'published' }).sort({ order: 1, createdAt: -1 });
    res.json(services);
  } catch (error) {
    logger.error('Error fetching services:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Get portfolio items
router.get('/portfolio', async (req, res) => {
  try {
    const portfolioItems = await Portfolio.find({ status: 'published' }).sort({ createdAt: -1 });
    res.json(portfolioItems);
  } catch (error) {
    logger.error('Error fetching portfolio:', error);
    res.status(500).json({ error: 'Failed to fetch portfolio' });
  }
});

// Get testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ status: 'approved' }).sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    logger.error('Error fetching testimonials:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// Submit testimonial
router.post('/testimonials', [
  body('name').isLength({ min: 2, max: 100 }).trim().escape(),
  body('position').optional().isLength({ max: 100 }).trim().escape(),
  body('company').optional().isLength({ max: 100 }).trim().escape(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('content').isLength({ min: 10, max: 500 }).trim().escape(),
], async (req: Request, res: Response) => {
  try {
    console.log('Received testimonial submission:', req.body);
    
    const {
      name,
      position,
      company,
      rating,
      content
    } = req.body;
    
    console.log('Parsed data:', { name, position, company, rating, content });

    // Create new testimonial document in MongoDB
    const newTestimonial = new Testimonial({
      name,
      position: position || '',
      company: company || '',
      rating: Number(rating),
      content,
      status: 'pending', // Default to pending for admin approval
      featured: false
    });

    const savedTestimonial = await newTestimonial.save();
    logger.info(`Testimonial submitted: ${savedTestimonial._id} from ${name}`);

    res.status(201).json({
      message: 'Testimonial submitted successfully. It will be reviewed shortly.',
      testimonialId: savedTestimonial._id,
    });

  } catch (error) {
    console.error('Error processing testimonial submission:', error);
    logger.error('Error processing testimonial submission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get feedback
router.get('/feedback', async (req, res) => {
  try {
    const feedback = await Feedback.find({ status: 'new' }).sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    logger.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// Submit feedback
router.post('/feedback', [
  body('name').isLength({ min: 2, max: 100 }).trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('subject').isLength({ min: 2, max: 100 }).trim().escape(),
  body('message').isLength({ min: 10, max: 2000 }).trim(),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, subject, message } = req.body;

    // Create new feedback document in MongoDB
    const newFeedback = new Feedback({
      name,
      email,
      subject,
      message,
      status: 'new',
      priority: 'medium'
    });

    const savedFeedback = await newFeedback.save();
    logger.info(`Feedback submitted: ${savedFeedback._id} from ${email}`);

    res.status(201).json({
      message: 'Feedback submitted successfully. Thank you for your input!',
      feedbackId: savedFeedback._id,
    });

  } catch (error) {
    console.error('Error processing feedback submission:', error);
    logger.error('Error processing feedback submission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get published articles
router.get('/articles', async (req, res) => {
  try {
    const articles = await Article.find({ status: 'published' }).sort({ published_at: -1 });
    res.json(articles);
  } catch (error) {
    logger.error('Error fetching articles:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// Get article by slug
router.get('/articles/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const article = await Article.findOne({ slug, status: 'published' });
    
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    res.json(article);
  } catch (error) {
    logger.error('Error fetching article:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

// Get events
router.get('/events', async (req, res) => {
  try {
    const events = await Event.find({ status: 'published' }).sort({ event_date: -1 });
    res.json(events);
  } catch (error) {
    logger.error('Error fetching events:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

export const publicRoutes = router;