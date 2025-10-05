import mongoose from 'mongoose';

const AdminUserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  name: { type: String },
  role: { type: String, enum: ['superadmin', 'admin', 'editor'], default: 'editor' },
  is_active: { type: Boolean, default: true },
  totp_secret: { type: String },
}, { timestamps: true });

const AdminUser = mongoose.model('AdminUser', AdminUserSchema);

export default AdminUser;

