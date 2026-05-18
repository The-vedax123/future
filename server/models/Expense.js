import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      enum: [
        'Food', 'Transport', 'Airtime/Data', 'Rent', 'School', 'Clothing',
        'Entertainment', 'Family Support', 'Health', 'Business', 'Savings', 'Other',
      ],
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['Cash', 'Mobile Money', 'Bank Card', 'Bank Transfer', 'Other'],
      required: true,
    },
    date: { type: Date, required: true },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Expense', expenseSchema);
