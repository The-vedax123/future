import Expense from '../models/Expense.js';
import { getMonthRange } from '../utils/dashboardHelpers.js';

export const createExpense = async (req, res) => {
  try {
    const { amount, category, paymentMethod, date, notes } = req.body;
    if (!amount || !category || !paymentMethod || !date) {
      return res.status(400).json({ message: 'Required fields missing' });
    }
    const expense = await Expense.create({
      userId: req.user._id,
      amount,
      category,
      paymentMethod,
      date,
      notes: notes || '',
    });
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMonthlyExpenses = async (req, res) => {
  try {
    const { start, end } = getMonthRange();
    const expenses = await Expense.find({
      userId: req.user._id,
      date: { $gte: start, $lte: end },
    });
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    res.json({ expenses, total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getExpenseCategories = async (req, res) => {
  try {
    const { start, end } = getMonthRange();
    const categories = await Expense.aggregate([
      { $match: { userId: req.user._id, date: { $gte: start, $lte: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
      { $sort: { total: -1 } },
    ]);
    res.json(categories.map((c) => ({ category: c._id, total: c.total })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, userId: req.user._id });
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    Object.assign(expense, req.body);
    await expense.save();
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, userId: req.user._id });
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    await expense.deleteOne();
    res.json({ message: 'Expense removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
