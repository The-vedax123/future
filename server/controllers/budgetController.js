import Budget from '../models/Budget.js';
import Expense from '../models/Expense.js';
import { formatMonth, getMonthRange } from '../utils/dashboardHelpers.js';

export const createBudget = async (req, res) => {
  try {
    const { category, monthlyLimit, month } = req.body;
    if (!category || monthlyLimit == null) {
      return res.status(400).json({ message: 'Category and monthly limit are required' });
    }
    const budget = await Budget.create({
      userId: req.user._id,
      category,
      monthlyLimit,
      month: month || formatMonth(),
    });
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBudgets = async (req, res) => {
  try {
    const month = req.query.month || formatMonth();
    const budgets = await Budget.find({ userId: req.user._id, month });
    const { start, end } = getMonthRange();
    const expenses = await Expense.find({
      userId: req.user._id,
      date: { $gte: start, $lte: end },
    });

    const enriched = budgets.map((budget) => {
      const spent = expenses
        .filter((e) => e.category === budget.category)
        .reduce((sum, e) => sum + e.amount, 0);
      const remaining = budget.monthlyLimit - spent;
      const percentage = budget.monthlyLimit > 0 ? (spent / budget.monthlyLimit) * 100 : 0;
      let status = 'ok';
      if (percentage >= 100) status = 'exceeded';
      else if (percentage >= 80) status = 'warning';

      return {
        ...budget.toObject(),
        spent,
        remaining,
        percentage: Math.round(percentage),
        status,
        warningMessage:
          status === 'warning'
            ? `You have used ${Math.round(percentage)}% of your ${budget.category} budget.`
            : status === 'exceeded'
              ? `You have exceeded your ${budget.category} budget.`
              : null,
      };
    });

    res.json(enriched);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({ _id: req.params.id, userId: req.user._id });
    if (!budget) return res.status(404).json({ message: 'Budget not found' });
    Object.assign(budget, req.body);
    await budget.save();
    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({ _id: req.params.id, userId: req.user._id });
    if (!budget) return res.status(404).json({ message: 'Budget not found' });
    await budget.deleteOne();
    res.json({ message: 'Budget removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
