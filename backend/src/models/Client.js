import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  email: String, company: String, phone: String, notes: String
}, { timestamps: true });
export default mongoose.model('Client', schema);
