import ProfitCalculation from '../models/ProfitCalculation.js';

function calculateProfit(data) {
  const { buyingCost, sellingPrice, quantity, transportCost = 0, packagingCost = 0, otherExpenses = 0 } = data;
  const totalCost = buyingCost * quantity + transportCost + packagingCost + otherExpenses;
  const totalRevenue = sellingPrice * quantity;
  const grossProfit = totalRevenue - buyingCost * quantity;
  const netProfit = totalRevenue - totalCost;
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
  return { totalCost, totalRevenue, grossProfit, netProfit, profitMargin: Math.round(profitMargin * 100) / 100 };
}

export function getProfitAdvice(margin) {
  if (margin < 0) return 'You are making a loss. Review your costs and selling price immediately.';
  if (margin < 10) return 'If your profit margin is below 10%, consider increasing your selling price or reducing costs.';
  if (margin < 25) return 'Your profit is modest. Look for ways to buy cheaper or sell more volume.';
  return 'Good profit margin! Keep tracking costs and reinvest wisely in your business.';
}

export const createProfitCalculation = async (req, res) => {
  try {
    const { productName, buyingCost, sellingPrice, quantity, transportCost, packagingCost, otherExpenses } = req.body;
    if (!productName || buyingCost == null || sellingPrice == null || !quantity) {
      return res.status(400).json({ message: 'Required fields missing' });
    }
    const calc = calculateProfit(req.body);
    const record = await ProfitCalculation.create({
      userId: req.user._id,
      productName,
      buyingCost,
      sellingPrice,
      quantity,
      transportCost: transportCost || 0,
      packagingCost: packagingCost || 0,
      otherExpenses: otherExpenses || 0,
      ...calc,
    });
    res.status(201).json({
      ...record.toObject(),
      advice: getProfitAdvice(calc.profitMargin),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfitCalculations = async (req, res) => {
  try {
    const records = await ProfitCalculation.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfitCalculationById = async (req, res) => {
  try {
    const record = await ProfitCalculation.findOne({ _id: req.params.id, userId: req.user._id });
    if (!record) return res.status(404).json({ message: 'Calculation not found' });
    res.json({ ...record.toObject(), advice: getProfitAdvice(record.profitMargin) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProfitCalculation = async (req, res) => {
  try {
    const record = await ProfitCalculation.findOne({ _id: req.params.id, userId: req.user._id });
    if (!record) return res.status(404).json({ message: 'Calculation not found' });
    await record.deleteOne();
    res.json({ message: 'Calculation removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const previewProfit = async (req, res) => {
  const calc = calculateProfit(req.body);
  res.json({ ...calc, advice: getProfitAdvice(calc.profitMargin) });
};
