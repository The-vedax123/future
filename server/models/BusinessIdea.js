import mongoose from 'mongoose';

const businessIdeaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    minCapital: { type: Number, required: true },
    maxCapital: { type: Number, required: true },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
    skillRequired: { type: String, required: true },
    bestLocation: { type: [String], default: [] },
    itemsNeeded: { type: [String], default: [] },
    startupSteps: { type: [String], default: [] },
    possibleProfit: { type: String, required: true },
    sevenDayPlan: { type: [String], default: [] },
    pros: { type: [String], default: [] },
    cons: { type: [String], default: [] },
    risks: { type: String, default: '' },
    budgetBreakdown: { type: String, default: '' },
    goalTags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('BusinessIdea', businessIdeaSchema);
