import mongoose from 'mongoose';

const JobHuntSchema = new mongoose.Schema({
  contact_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact', required: true },
  status: { 
    type: String, 
    enum: ['pending', 'in_progress', 'completed', 'failed'], 
    default: 'pending' 
  },
  priority: { 
    type: String, 
    enum: ['low', 'medium', 'high'], 
    default: 'medium' 
  },
  assigned_to: { type: String },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  notes: { type: String },
  started_at: { type: Date },
  completed_at: { type: Date },
  estimated_completion: { type: Date },
  job_applications: [{
    company: String,
    position: String,
    applied_at: Date,
    status: { type: String, enum: ['applied', 'interview', 'rejected', 'offered'] },
    notes: String
  }],
  interviews: [{
    company: String,
    position: String,
    scheduled_at: Date,
    type: { type: String, enum: ['phone', 'video', 'in-person'] },
    status: { type: String, enum: ['scheduled', 'completed', 'cancelled'] },
    notes: String
  }],
  ai_solutions: [{
    solution_name: String,
    description: String,
    benefits: [String],
    implementation_steps: [String],
    estimated_timeframe: String,
    success_probability: Number
  }],
  job_matches: [{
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
  }]
}, { timestamps: true });

const JobHunt = mongoose.model('JobHunt', JobHuntSchema);

export default JobHunt;