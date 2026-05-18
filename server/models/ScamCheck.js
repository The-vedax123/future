import mongoose from 'mongoose';

const scamCheckSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
    riskLevel: { type: String, required: true },
    redFlags: { type: [String], default: [] },
    explanation: { type: String, required: true },
    recommendation: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('ScamCheck', scamCheckSchema);
