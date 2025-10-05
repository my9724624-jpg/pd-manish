import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  event_date: { type: Date, required: true },
  location: { type: String, required: true },
  image: { type: String },
  registration_link: { type: String },
  capacity: { type: Number },
  registered_count: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['draft', 'published', 'cancelled'], 
    default: 'draft' 
  },
  featured: { type: Boolean, default: false },
  tags: [{ type: String }],
}, { timestamps: true });

const Event = mongoose.model('Event', EventSchema);

export default Event;