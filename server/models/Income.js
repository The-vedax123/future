import mongoose from 'mongoose';

const incomeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true, min: 0 },
    source: {
      type: String,
      enum: ['Salary', 'Allowance', 'Business income', 'Freelance work', 'Gift', 'Other'],
      required: true,
    },
    date: { type: Date, required: true },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Income', incomeSchema);
