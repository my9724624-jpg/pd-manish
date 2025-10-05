import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { logger } from '../config/logger.js';
import Contact from '../models/Contact.js';
import JobHunt from '../models/JobHunt.js';
import Article from '../models/Article.js';
import Testimonial from '../models/Testimonial.js';
import Feedback from '../models/Feedback.js';
import Event from '../models/Event.js';
import Portfolio from '../models/Portfolio.js';
import AdminUser from '../models/AdminUser.js';
import Service from '../models/Service.js';
import bcrypt from 'bcryptjs';
import { JobHuntService } from '../services/JobHuntService.js';

const router = express.Router();
const jobHuntService = new JobHuntService();

// Dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const [
      pendingHunts,
      completedHunts,
      totalArticles,
      publishedArticles,
      totalTestimonials,
      approvedTestimonials,
      totalFeedback,
      totalContacts,
      totalUsers
    ] = await Promise.all([
      JobHunt.countDocuments({ status: 'pending' }),
      JobHunt.countDocuments({ status: 'completed' }),
      Article.countDocuments(),
      Article.countDocuments({ status: 'published' }),
      Testimonial.countDocuments(),
      Testimonial.countDocuments({ status: 'approved' }),
      Feedback.countDocuments(),
      Contact.countDocuments(),
      AdminUser.countDocuments()
    ]);

    // Get recent activity (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      recentJobHunts,
      recentArticles,
      recentFeedback,
      recentContacts,
      recentUsers
    ] = await Promise.all([
      JobHunt.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Article.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Feedback.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Contact.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      AdminUser.countDocuments({ createdAt: { $gte: thirtyDaysAgo } })
    ]);

    res.json({
      pendingHunts,
      completedHunts,
      totalArticles,
      publishedArticles,
      totalTestimonials,
      approvedTestimonials,
      totalFeedback,
      totalContacts,
      totalUsers,
      recentActivity: {
        jobHunts: recentJobHunts,
        articles: recentArticles,
        feedback: recentFeedback,
        contacts: recentContacts,
        users: recentUsers
      }
    });
  } catch (error) {
    logger.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Get all feedback
router.get('/feedback', async (req, res) => {
  try {
    const feedback = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    logger.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// Get feedback by ID
router.get('/feedback/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    res.json(feedback);
  } catch (error) {
    logger.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// Update feedback
router.put('/feedback/:id', async (req, res) => {
  try {
    const { status, priority, assigned_to, notes } = req.body;
    const updatedFeedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status, priority, assigned_to, notes },
      { new: true }
    );
    
    if (!updatedFeedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    logger.info(`Feedback updated: ${updatedFeedback._id}`);
    res.json(updatedFeedback);
  } catch (error) {
    logger.error('Error updating feedback:', error);
    res.status(500).json({ error: 'Failed to update feedback' });
  }
});

// Create feedback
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

    const { name, email, subject, message, status = 'new', priority = 'medium' } = req.body;

    // Create new feedback document in MongoDB
    const newFeedback = new Feedback({
      name,
      email,
      subject,
      message,
      status,
      priority
    });

    const savedFeedback = await newFeedback.save();
    logger.info(`Feedback created: ${savedFeedback._id} from ${email}`);

    res.status(201).json(savedFeedback);
  } catch (error) {
    logger.error('Error creating feedback:', error);
    res.status(500).json({ error: 'Failed to create feedback' });
  }
});

// Delete feedback
router.delete('/feedback/:id', async (req: Request, res: Response) => {
  try {
    const deletedFeedback = await Feedback.findByIdAndDelete(req.params.id);
    
    if (!deletedFeedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    logger.info(`Feedback deleted: ${deletedFeedback._id}`);
    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    logger.error('Error deleting feedback:', error);
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});

// Get all articles
router.get('/articles', async (req: Request, res: Response) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.json(articles);
  } catch (error) {
    logger.error('Error fetching articles:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// Get article by ID
router.get('/articles/:id', async (req: Request, res: Response) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(article);
  } catch (error) {
    logger.error('Error fetching article:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

// Create article
router.post('/articles', [
  body('title').isLength({ min: 1, max: 200 }).trim().escape(),
  body('content').isLength({ min: 1 }).trim(),
  body('slug').isLength({ min: 1, max: 200 }).trim().escape(),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, slug, content, excerpt, featured_image, tags, category, author, status, published_at, meta_title, meta_description } = req.body;

    // Create new article document in MongoDB
    const newArticle = new Article({
      title,
      slug,
      content,
      excerpt,
      featured_image,
      tags,
      category,
      author,
      status,
      published_at,
      meta_title,
      meta_description
    });

    const savedArticle = await newArticle.save();
    logger.info(`Article created: ${savedArticle._id} with title ${title}`);

    res.status(201).json(savedArticle);
  } catch (error) {
    logger.error('Error creating article:', error);
    res.status(500).json({ error: 'Failed to create article' });
  }
});

// Update article
router.put('/articles/:id', async (req: Request, res: Response) => {
  try {
    const { title, slug, content, excerpt, featured_image, tags, category, author, status, published_at, meta_title, meta_description } = req.body;
    
    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      { title, slug, content, excerpt, featured_image, tags, category, author, status, published_at, meta_title, meta_description },
      { new: true }
    );
    
    if (!updatedArticle) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    logger.info(`Article updated: ${updatedArticle._id}`);
    res.json(updatedArticle);
  } catch (error) {
    logger.error('Error updating article:', error);
    res.status(500).json({ error: 'Failed to update article' });
  }
});

// Delete article
router.delete('/articles/:id', async (req: Request, res: Response) => {
  try {
    const deletedArticle = await Article.findByIdAndDelete(req.params.id);
    
    if (!deletedArticle) {
      return res.status(404).json({ error: 'Article not found' });
    }
    
    logger.info(`Article deleted: ${deletedArticle._id}`);
    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    logger.error('Error deleting article:', error);
    res.status(500).json({ error: 'Failed to delete article' });
  }
});

// Get all testimonials
router.get('/testimonials', async (req: Request, res: Response) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    logger.error('Error fetching testimonials:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// Get testimonial by ID
router.get('/testimonials/:id', async (req: Request, res: Response) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    res.json(testimonial);
  } catch (error) {
    logger.error('Error fetching testimonial:', error);
    res.status(500).json({ error: 'Failed to fetch testimonial' });
  }
});

// Create testimonial
router.post('/testimonials', [
  body('name').isLength({ min: 1, max: 100 }).trim().escape(),
  body('content').isLength({ min: 1, max: 1000 }).trim(),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, position, company, content, rating, image, status, featured } = req.body;

    // Create new testimonial document in MongoDB
    const newTestimonial = new Testimonial({
      name,
      position,
      company,
      content,
      rating,
      image,
      status,
      featured
    });

    const savedTestimonial = await newTestimonial.save();
    logger.info(`Testimonial created: ${savedTestimonial._id} for ${name}`);

    res.status(201).json(savedTestimonial);
  } catch (error) {
    logger.error('Error creating testimonial:', error);
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

// Update testimonial
router.put('/testimonials/:id', async (req: Request, res: Response) => {
  try {
    const { name, position, company, content, rating, image, status, featured } = req.body;
    
    const updatedTestimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { name, position, company, content, rating, image, status, featured },
      { new: true }
    );
    
    if (!updatedTestimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    
    logger.info(`Testimonial updated: ${updatedTestimonial._id}`);
    res.json(updatedTestimonial);
  } catch (error) {
    logger.error('Error updating testimonial:', error);
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
});

// Delete testimonial
router.delete('/testimonials/:id', async (req: Request, res: Response) => {
  try {
    const deletedTestimonial = await Testimonial.findByIdAndDelete(req.params.id);
    
    if (!deletedTestimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    
    logger.info(`Testimonial deleted: ${deletedTestimonial._id}`);
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    logger.error('Error deleting testimonial:', error);
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

// Get all events
router.get('/events', async (req: Request, res: Response) => {
  try {
    const events = await Event.find().sort({ event_date: -1 });
    res.json(events);
  } catch (error) {
    logger.error('Error fetching events:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get event by ID
router.get('/events/:id', async (req: Request, res: Response) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    logger.error('Error fetching event:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Create event
router.post('/events', [
  body('title').isLength({ min: 1, max: 200 }).trim().escape(),
  body('description').isLength({ min: 1 }).trim(),
  body('event_date').isISO8601(),
  body('location').isLength({ min: 1, max: 200 }).trim().escape(),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, event_date, location, image, registration_link, capacity, status, featured, tags } = req.body;

    // Create new event document in MongoDB
    const newEvent = new Event({
      title,
      description,
      event_date,
      location,
      image,
      registration_link,
      capacity,
      status,
      featured,
      tags
    });

    const savedEvent = await newEvent.save();
    logger.info(`Event created: ${savedEvent._id} with title ${title}`);

    res.status(201).json(savedEvent);
  } catch (error) {
    logger.error('Error creating event:', error);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// Update event
router.put('/events/:id', async (req: Request, res: Response) => {
  try {
    const { title, description, event_date, location, image, registration_link, capacity, registered_count, status, featured, tags } = req.body;
    
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      { title, description, event_date, location, image, registration_link, capacity, registered_count, status, featured, tags },
      { new: true }
    );
    
    if (!updatedEvent) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    logger.info(`Event updated: ${updatedEvent._id}`);
    res.json(updatedEvent);
  } catch (error) {
    logger.error('Error updating event:', error);
    res.status(500).json({ error: 'Failed to update event' });
  }
});

// Delete event
router.delete('/events/:id', async (req: Request, res: Response) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    
    if (!deletedEvent) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    logger.info(`Event deleted: ${deletedEvent._id}`);
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    logger.error('Error deleting event:', error);
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

// Get all portfolio items
router.get('/portfolio', async (req: Request, res: Response) => {
  try {
    const portfolioItems = await Portfolio.find().sort({ createdAt: -1 });
    res.json(portfolioItems);
  } catch (error) {
    logger.error('Error fetching portfolio items:', error);
    res.status(500).json({ error: 'Failed to fetch portfolio items' });
  }
});

// Get portfolio item by ID
router.get('/portfolio/:id', async (req: Request, res: Response) => {
  try {
    const portfolioItem = await Portfolio.findById(req.params.id);
    if (!portfolioItem) {
      return res.status(404).json({ error: 'Portfolio item not found' });
    }
    res.json(portfolioItem);
  } catch (error) {
    logger.error('Error fetching portfolio item:', error);
    res.status(500).json({ error: 'Failed to fetch portfolio item' });
  }
});

// Create portfolio item
router.post('/portfolio', [
  body('title').isLength({ min: 1, max: 200 }).trim().escape(),
  body('description').isLength({ min: 1 }).trim(),
  body('category').isLength({ min: 1, max: 100 }).trim().escape(),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, image, category, tags, client, project_date, project_url, status, featured } = req.body;

    // Create new portfolio document in MongoDB
    const newPortfolioItem = new Portfolio({
      title,
      description,
      image,
      category,
      tags,
      client,
      project_date,
      project_url,
      status,
      featured
    });

    const savedPortfolioItem = await newPortfolioItem.save();
    logger.info(`Portfolio item created: ${savedPortfolioItem._id} with title ${title}`);

    res.status(201).json(savedPortfolioItem);
  } catch (error) {
    logger.error('Error creating portfolio item:', error);
    res.status(500).json({ error: 'Failed to create portfolio item' });
  }
});

// Update portfolio item
router.put('/portfolio/:id', async (req: Request, res: Response) => {
  try {
    const { title, description, image, category, tags, client, project_date, project_url, status, featured } = req.body;
    
    const updatedPortfolioItem = await Portfolio.findByIdAndUpdate(
      req.params.id,
      { title, description, image, category, tags, client, project_date, project_url, status, featured },
      { new: true }
    );
    
    if (!updatedPortfolioItem) {
      return res.status(404).json({ error: 'Portfolio item not found' });
    }
    
    logger.info(`Portfolio item updated: ${updatedPortfolioItem._id}`);
    res.json(updatedPortfolioItem);
  } catch (error) {
    logger.error('Error updating portfolio item:', error);
    res.status(500).json({ error: 'Failed to update portfolio item' });
  }
});

// Delete portfolio item
router.delete('/portfolio/:id', async (req: Request, res: Response) => {
  try {
    const deletedPortfolioItem = await Portfolio.findByIdAndDelete(req.params.id);
    
    if (!deletedPortfolioItem) {
      return res.status(404).json({ error: 'Portfolio item not found' });
    }
    
    logger.info(`Portfolio item deleted: ${deletedPortfolioItem._id}`);
    res.json({ message: 'Portfolio item deleted successfully' });
  } catch (error) {
    logger.error('Error deleting portfolio item:', error);
    res.status(500).json({ error: 'Failed to delete portfolio item' });
  }
});

// Get all contacts
router.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    logger.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// Get contact by ID
router.get('/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.json(contact);
  } catch (error) {
    logger.error('Error fetching contact:', error);
    res.status(500).json({ error: 'Failed to fetch contact' });
  }
});

// Update contact
router.put('/contacts/:id', async (req, res) => {
  try {
    const { status, priority, assigned_to, notes } = req.body;
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status, priority, assigned_to, notes },
      { new: true }
    );
    
    if (!updatedContact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    logger.info(`Contact updated: ${updatedContact._id}`);
    res.json(updatedContact);
  } catch (error) {
    logger.error('Error updating contact:', error);
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

// Delete contact
router.delete('/contacts/:id', async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);
    
    if (!deletedContact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    logger.info(`Contact deleted: ${deletedContact._id}`);
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    logger.error('Error deleting contact:', error);
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

// Create contact
router.post('/contacts', [
  body('name').isLength({ min: 2, max: 100 }).trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('phone').isLength({ min: 5, max: 20 }).trim().escape(),
  body('company_name').isLength({ min: 1, max: 100 }).trim().escape(),
  body('country').isLength({ min: 2, max: 100 }).trim().escape(),
  body('job_title').isLength({ min: 2, max: 100 }).trim().escape(),
  body('job_details').isLength({ min: 10, max: 2000 }).trim(),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, company_name, country, job_title, job_details, 
            preferred_contact_time, status = 'new', priority = 'medium', assigned_to, notes } = req.body;

    // Create new contact document in MongoDB
    const newContact = new Contact({
      name,
      email,
      phone,
      company_name,
      country,
      job_title,
      job_details,
      preferred_contact_time,
      status,
      priority,
      assigned_to,
      notes
    });

    const savedContact = await newContact.save();
    logger.info(`Contact created: ${savedContact._id} from ${email}`);

    res.status(201).json(savedContact);
  } catch (error) {
    logger.error('Error creating contact:', error);
    res.status(500).json({ error: 'Failed to create contact' });
  }
});

// Get AI solution for contact
router.get('/contacts/:id/job-hunt', async (req: Request, res: Response) => {
  try {
    const jobHunt = await JobHunt.findOne({ contact_id: req.params.id });
    if (!jobHunt) {
      return res.status(404).json({ error: 'AI solution not found for this contact' });
    }
    res.json(jobHunt);
  } catch (error) {
    logger.error('Error fetching AI solution:', error);
    res.status(500).json({ error: 'Failed to fetch AI solution' });
  }
});

// Run AI solution manually for contact
router.post('/contacts/:id/run-hunt', async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    // Create a new AI solution for this contact
    const newJobHunt = new JobHunt({
      contact_id: contact._id,
      status: 'in_progress',
      priority: contact.priority || 'medium',
      notes: 'Manual AI solution initiated from admin panel',
      started_at: new Date()
    });

    const savedJobHunt = await newJobHunt.save();
    
    // Update contact with AI solution ID
    contact.job_hunt_id = savedJobHunt._id;
    contact.status = 'processing';
    await contact.save();

    // Process the AI solution with AI recommendations
    try {
      const { matches, solutions } = await jobHuntService.processJobHunt(contact);
      
      // Update AI solution with results
      savedJobHunt.status = 'completed';
      savedJobHunt.completed_at = new Date();
      
      // Add matches
      if (Array.isArray(matches)) {
        matches.forEach(match => {
          savedJobHunt.job_matches.push(match);
        });
      }
      
      // Add AI recommendations
      if (Array.isArray(solutions)) {
        solutions.forEach(solution => {
          savedJobHunt.ai_solutions.push(solution);
        });
      }
      
      savedJobHunt.progress = 100;
      
      await savedJobHunt.save();
      
      // Update contact status
      contact.status = 'completed';
      contact.hunted_results = {
        matches: Array.isArray(matches) ? matches : [],
        solutions: Array.isArray(solutions) ? solutions : []
      } as any;
      contact.hunted_results_sent = false; // Reset flag so results can be sent
      
      await contact.save();
      
      logger.info(`AI-powered solution completed for contact: ${contact._id}`);
      res.json({ 
        message: 'AI-powered solution completed successfully', 
        solutionId: savedJobHunt._id,
        matches: matches.slice(0, 3), // Return top 3 matches
        solutions: solutions.slice(0, 2) // Return top 2 recommendations
      });
    } catch (processingError) {
      // Update AI solution status to failed
      savedJobHunt.status = 'failed';
      savedJobHunt.completed_at = new Date();
      await savedJobHunt.save();
      
      // Update contact status
      contact.status = 'completed'; // Still mark as completed even if failed
      await contact.save();
      
      logger.error('Error processing AI solution:', processingError);
      res.status(500).json({ 
        error: 'Failed to process AI solution',
        solutionId: savedJobHunt._id 
      });
    }
  } catch (error) {
    logger.error('Error initiating AI solution:', error);
    res.status(500).json({ error: 'Failed to initiate AI solution' });
  }
});

// Get all admin users
router.get('/users', async (req: Request, res: Response) => {
  try {
    // Exclude password hashes from the response
    const users = await AdminUser.find({}, { password_hash: 0 }).sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    logger.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get user by ID
router.get('/users/:id', async (req: Request, res: Response) => {
  try {
    // Exclude password hash from the response
    const user = await AdminUser.findById(req.params.id, { password_hash: 0 });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logger.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Create user
router.post('/users', [
  body('email').isEmail().normalizeEmail(),
  body('name').isLength({ min: 1, max: 100 }).trim().escape(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['superadmin', 'admin', 'editor']),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, name, password, role, is_active } = req.body;

    // Check if user already exists
    const existingUser = await AdminUser.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    // Create new user document in MongoDB
    const newUser = new AdminUser({
      email,
      name,
      password_hash,
      role,
      is_active
    });

    const savedUser = await newUser.save();
    logger.info(`User created: ${savedUser._id} with email ${email}`);

    // Return user without password hash
    const userResponse = {
      id: savedUser._id,
      email: savedUser.email,
      name: savedUser.name,
      role: savedUser.role,
      is_active: savedUser.is_active,
      createdAt: savedUser.createdAt,
      updatedAt: savedUser.updatedAt
    };

    res.status(201).json(userResponse);
  } catch (error) {
    logger.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Update user
router.put('/users/:id', [
  body('email').optional().isEmail().normalizeEmail(),
  body('name').optional().isLength({ min: 1, max: 100 }).trim().escape(),
  body('password').optional().isLength({ min: 6 }),
  body('role').optional().isIn(['superadmin', 'admin', 'editor']),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, name, password, role, is_active } = req.body;
    
    // Prepare update object
    const updateData: any = {};
    if (email) updateData.email = email;
    if (name) updateData.name = name;
    if (role) updateData.role = role;
    if (typeof is_active !== 'undefined') updateData.is_active = is_active;
    
    // Hash password if provided
    if (password) {
      const saltRounds = 10;
      updateData.password_hash = await bcrypt.hash(password, saltRounds);
    }
    
    const updatedUser = await AdminUser.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, projection: { password_hash: 0 } }
    );
    
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    logger.info(`User updated: ${updatedUser._id}`);
    res.json(updatedUser);
  } catch (error) {
    logger.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete user
router.delete('/users/:id', async (req: Request, res: Response) => {
  try {
    // Prevent users from deleting themselves
    // This would need to be checked against the current user's ID in a real implementation
    
    const deletedUser = await AdminUser.findByIdAndDelete(req.params.id);
    
    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    logger.info(`User deleted: ${deletedUser._id}`);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    logger.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// Get all services
router.get('/services', async (req: Request, res: Response) => {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: -1 });
    res.json(services);
  } catch (error) {
    logger.error('Error fetching services:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Get service by ID
router.get('/services/:id', async (req: Request, res: Response) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    logger.error('Error fetching service:', error);
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

// Create service
router.post('/services', [
  body('id').isLength({ min: 1, max: 100 }).trim().escape(),
  body('title').isLength({ min: 1, max: 200 }).trim().escape(),
  body('description').isLength({ min: 1 }).trim(),
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id, title, description, features, icon, status, order } = req.body;

    // Check if service with this ID already exists
    const existingService = await Service.findOne({ id });
    if (existingService) {
      return res.status(400).json({ error: 'Service with this ID already exists' });
    }

    // Create new service document in MongoDB
    const newService = new Service({
      id,
      title,
      description,
      features: features || [],
      icon: icon || '',
      status: status || 'draft',
      order: order || 0
    });

    const savedService = await newService.save();
    logger.info(`Service created: ${savedService._id} with title ${title}`);

    res.status(201).json(savedService);
  } catch (error) {
    logger.error('Error creating service:', error);
    res.status(500).json({ error: 'Failed to create service' });
  }
});

// Update service
router.put('/services/:id', async (req: Request, res: Response) => {
  try {
    const { id, title, description, features, icon, status, order } = req.body;
    
    // Prevent changing the ID
    const updateData: any = {
      title,
      description,
      features: features || [],
      icon: icon || '',
      status: status || 'draft',
      order: order !== undefined ? order : 0
    };
    
    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    
    if (!updatedService) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    logger.info(`Service updated: ${updatedService._id}`);
    res.json(updatedService);
  } catch (error) {
    logger.error('Error updating service:', error);
    res.status(500).json({ error: 'Failed to update service' });
  }
});

// Delete service
router.delete('/services/:id', async (req: Request, res: Response) => {
  try {
    const deletedService = await Service.findByIdAndDelete(req.params.id);
    
    if (!deletedService) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    logger.info(`Service deleted: ${deletedService._id}`);
    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    logger.error('Error deleting service:', error);
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

export const adminRoutes = router;