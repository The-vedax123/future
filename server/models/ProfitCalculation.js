import mongoose from 'mongoose';

const profitCalculationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productName: { type: String, required: true },
    buyingCost: { type: Number, required: true },
    sellingPrice: { type: Number, required: true },
    quantity: { type: Number, required: true },
    transportCost: { type: Number, default: 0 },
    packagingCost: { type: Number, default: 0 },
    otherExpenses: { type: Number, default: 0 },
    totalCost: { type: Number, required: true },
    totalRevenue: { type: Number, required: true },
    grossProfit: { type: Number, required: true },
    netProfit: { type: Number, required: true },
    profitMargin: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('ProfitCalculation', profitCalculationSchema);
