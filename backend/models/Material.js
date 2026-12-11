import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true }, description: { type: String, maxlength: 2000 },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true }, facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true }, module: { type: String, required: true }, topic: { type: String, required: true }, tags: [String],
  fileName: { type: String, required: true }, fileType: { type: String, required: true }, fileSize: { type: Number, required: true }, storageKey: { type: String, required: true }, downloadCount: { type: Number, default: 0 }
}, { timestamps: true });
schema.index({ courseId: 1, createdAt: -1 }); schema.index({ subject: 'text', topic: 'text', title: 'text', tags: 'text' });
export default mongoose.model('Material', schema);
