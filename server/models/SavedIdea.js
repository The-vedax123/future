import mongoose from 'mongoose';

const savedIdeaSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    ideaType: { type: String, enum: ['business', 'investment', 'learning'], required: true },
    ideaId: { type: mongoose.Schema.Types.ObjectId, required: true },
  },
  { timestamps: true }
);

savedIdeaSchema.index({ userId: 1, ideaType: 1, ideaId: 1 }, { unique: true });

export default mongoose.model('SavedIdea', savedIdeaSchema);
