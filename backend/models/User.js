import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['student', 'faculty'], default: 'student' },
  universityId: { type: String, required: true, trim: true },
  profileImage: String, isActive: { type: Boolean, default: true }
}, { timestamps: true });
schema.methods.comparePassword = function (password) { return bcrypt.compare(password, this.passwordHash); };
export default mongoose.model('User', schema);
