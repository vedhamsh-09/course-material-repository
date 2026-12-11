import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  courseName: { type: String, required: true, trim: true },
  courseCode: { type: String, required: true, uppercase: true, trim: true, unique: true },
  description: { type: String, required: true, maxlength: 1000 },
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
schema.index({ facultyId: 1 });
export default mongoose.model('Course', schema);
