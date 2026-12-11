import mongoose from 'mongoose';
const schema = new mongoose.Schema({ materialId: { type: mongoose.Schema.Types.ObjectId, ref: 'Material', required: true }, studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, rating: { type: Boolean, default: true } }, { timestamps: true });
schema.index({ materialId: 1, studentId: 1 }, { unique: true });
export default mongoose.model('Feedback', schema);
