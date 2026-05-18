import mongoose from 'mongoose';

const investmentOptionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    minimumAmount: { type: Number, required: true },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
    timePeriod: { type: [String], default: [] },
    pros: { type: [String], default: [] },
    cons: { type: [String], default: [] },
    bestFor: { type: String, default: '' },
    howItWorks: { type: String, default: '' },
    beginnerTip: { type: String, default: '' },
    goalTags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('InvestmentOption', investmentOptionSchema);
