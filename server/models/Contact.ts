import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  company_name: { type: String, required: true },
  country: { type: String, required: true },
  job_title: { type: String, required: true },
  job_details: { type: String, required: true },
  preferred_contact_time: { type: String },
  status: { 
    type: String, 
    enum: ['new', 'processing', 'completed', 'cancelled'], 
    default: 'new' 
  },
  hunted_results_sent: { type: Boolean, default: false },
  hunted_results: { 
    matches: [{
      title: String,
      company: String,
      location: String,
      url: String,
      summary: String,
      relevance_score: Number,
      salary: String,
      job_type: String,
      remote_option: Boolean,
      posted_date: String,
      application_deadline: String
    }],
    solutions: [{
      solution_name: String,
      description: String,
      benefits: [String],
      implementation_steps: [String],
      estimated_timeframe: String,
      success_probability: Number
    }]
  },
  priority: { 
    type: String, 
    enum: ['low', 'medium', 'high'], 
    default: 'medium' 
  },
  assigned_to: { type: String },
  notes: { type: String },
  job_hunt_id: { type: mongoose.Schema.Types.ObjectId, ref: 'JobHunt' },
}, { timestamps: true });

const Contact = mongoose.model('Contact', ContactSchema);

export default Contact;