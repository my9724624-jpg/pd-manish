import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
// import { Queue } from 'bullmq';
import Contact from '../models/Contact.js';
import { logger } from '../config/logger.js';
// import { redisConfig } from '../config/redis.js';

const router = express.Router();

// Job queue for processing AI solutions - temporarily disabled
// const solutionQueue = new Queue('aiSolution', redisConfig);

// Contact form validation
const contactValidation = [
  body('name').isLength({ min: 2, max: 100 }).trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('phone').isLength({ min: 10, max: 20 }).trim(),
  body('company').isLength({ min: 2, max: 100 }).trim().escape(),
  body('country').isLength({ min: 2, max: 50 }).trim().escape(),
  body('jobTitle').isLength({ min: 2, max: 100 }).trim().escape(),
  body('jobDetails').isLength({ min: 10, max: 2000 }).trim(),
];

router.post('/', contactValidation, async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      email,
      phone,
      company,
      country,
      jobTitle,
      jobDetails
    } = req.body;

    // Create new contact document in MongoDB
    const newContact = new Contact({
      name,
      email,
      phone,
      company_name: company,
      country,
      job_title: jobTitle,
      job_details: jobDetails,
      status: 'new',
      hunted_results_sent: false
    });

    const savedContact = await newContact.save();

    // Add job to queue for processing - temporarily disabled
    // await solutionQueue.add('processAiSolution', { contactId: savedContact._id }, {
    //   delay: 1000, // Process after 1 second
    //   attempts: 3,
    //   backoff: {
    //     type: 'exponential',
    //     delay: 2000,
    //   },
    // });

    logger.info(`Contact created: ${savedContact._id} for ${email}`);

    res.status(202).json({
      message: 'Contact submitted successfully. AI solution initiated.',
      contactId: savedContact._id,
    });

  } catch (error) {
    logger.error('Error processing contact submission:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export const contactRoutes = router;