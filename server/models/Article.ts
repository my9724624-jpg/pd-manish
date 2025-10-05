import mongoose from 'mongoose';

const ArticleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  excerpt: { type: String },
  featured_image: { type: String },
  tags: [{ type: String }],
  category: { type: String },
  author: { type: String },
  status: { 
    type: String, 
    enum: ['draft', 'published', 'archived'], 
    default: 'draft' 
  },
  published_at: { type: Date },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  meta_title: { type: String },
  meta_description: { type: String },
}, { timestamps: true });

const Article = mongoose.model('Article', ArticleSchema);

export default Article;

