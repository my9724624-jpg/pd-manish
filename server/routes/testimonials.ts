import express from 'express';
import { body, validationResult } from 'express-validator';
import Testimonial from '../models/Testimonial.js';
import { logger } from '../config/logger.js';

const router = express.Router();

// Testimonial form validation
const testimonialValidation = [
  body('name').isLength({ min: 2, max: 100 }).trim().escape(),
  body('position').optional().isLength({ max: 100 }).trim().escape(),
  body('company').optional().isLength({ max: 100 }).trim().escape(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('content').isLength({ min: 10, max: 500 }).trim(),
];

router.post('/', testimonialValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      position,
      company,
      rating,
      content
    } = req.body;

    // Create new testimonial document in MongoDB
    const newTestimonial = new Testimonial({
      name,
      position: position || '',
      company: company || '',
      rating: parseInt(rating),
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
    logger.error('Error processing testimonial submission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as testimonialRoutes };