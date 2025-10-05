import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String },
  company: { type: String },
  content: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5 },
  image: { type: String },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
    default: 'pending' 
  },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

const Testimonial = mongoose.model('Testimonial', TestimonialSchema);

export default Testimonial;

