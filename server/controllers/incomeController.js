import Income from '../models/Income.js';
import { getMonthRange } from '../utils/dashboardHelpers.js';

export const createIncome = async (req, res) => {
  try {
    const { amount, source, date, notes } = req.body;
    if (!amount || !source || !date) {
      return res.status(400).json({ message: 'Amount, source, and date are required' });
    }
    const income = await Income.create({
      userId: req.user._id,
      amount,
      source,
      date,
      notes: notes || '',
    });
    res.status(201).json(income);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(incomes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMonthlyIncomes = async (req, res) => {
  try {
    const { start, end } = getMonthRange();
    const incomes = await Income.find({
      userId: req.user._id,
      date: { $gte: start, $lte: end },
    });
    const total = incomes.reduce((sum, i) => sum + i.amount, 0);
    res.json({ incomes, total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateIncome = async (req, res) => {
  try {
    const income = await Income.findOne({ _id: req.params.id, userId: req.user._id });
    if (!income) return res.status(404).json({ message: 'Income not found' });
    Object.assign(income, req.body);
    await income.save();
    res.json(income);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findOne({ _id: req.params.id, userId: req.user._id });
    if (!income) return res.status(404).json({ message: 'Income not found' });
    await income.deleteOne();
    res.json({ message: 'Income removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
