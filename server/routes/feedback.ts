import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import Feedback from '../models/Feedback.js';
import { logger } from '../config/logger.js';

const router = express.Router();

// Feedback form validation
const feedbackValidation = [
  body('name').isLength({ min: 2, max: 100 }).trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('subject').isLength({ min: 2, max: 100 }).trim().escape(),
  body('message').isLength({ min: 10, max: 2000 }).trim(),
];

router.post('/', feedbackValidation, async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      email,
      subject,
      message,
      status = 'new',
      priority = 'medium'
    } = req.body;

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

    res.status(201).json({
      message: 'Feedback submitted successfully.',
      feedbackId: savedFeedback._id,
    });

  } catch (error) {
    logger.error('Error processing feedback submission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all feedback (for admin dashboard)
router.get('/', async (req: Request, res: Response) => {
  try {
    const feedback = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    logger.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get feedback by ID (for admin dashboard)
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    res.json(feedback);
  } catch (error) {
    logger.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update feedback status (for admin dashboard)
router.put('/:id', async (req: Request, res: Response) => {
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
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete feedback (for admin dashboard)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deletedFeedback = await Feedback.findByIdAndDelete(req.params.id);
    
    if (!deletedFeedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    logger.info(`Feedback deleted: ${deletedFeedback._id}`);
    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    logger.error('Error deleting feedback:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export const feedbackRoutes = router;