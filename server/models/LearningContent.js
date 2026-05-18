import mongoose from 'mongoose';

const learningContentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    summary: { type: String, required: true },
    content: { type: String, required: true },
    readingTime: { type: String, required: true },
    beginnerTip: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('LearningContent', learningContentSchema);
