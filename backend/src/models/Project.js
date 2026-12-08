import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ['Planning', 'In Progress', 'On Hold', 'Completed'], default: 'Planning' },
  budget: { type: Number, default: 0 },
  deadline: Date
}, { timestamps: true });
export default mongoose.model('Project', schema);
