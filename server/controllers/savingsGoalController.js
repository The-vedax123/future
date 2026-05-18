import SavingsGoal from '../models/SavingsGoal.js';
import { getSavingsGoalStatus } from '../utils/dashboardHelpers.js';

export const createSavingsGoal = async (req, res) => {
  try {
    const { goalName, targetAmount, currentAmount, deadline, purpose } = req.body;
    if (!goalName || !targetAmount || !deadline) {
      return res.status(400).json({ message: 'Goal name, target amount, and deadline are required' });
    }
    const goal = await SavingsGoal.create({
      userId: req.user._id,
      goalName,
      targetAmount,
      currentAmount: currentAmount || 0,
      deadline,
      purpose: purpose || '',
    });
    res.status(201).json(enrichGoal(goal));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

function enrichGoal(goal) {
  const obj = goal.toObject ? goal.toObject() : goal;
  const progress = obj.targetAmount > 0 ? (obj.currentAmount / obj.targetAmount) * 100 : 0;
  const remaining = Math.max(0, obj.targetAmount - obj.currentAmount);
  const daysLeft = Math.max(0, Math.ceil((new Date(obj.deadline) - new Date()) / (1000 * 60 * 60 * 24)));
  return {
    ...obj,
    progress: Math.round(progress),
    remaining,
    daysLeft,
    status: getSavingsGoalStatus(obj),
  };
}

export const getSavingsGoals = async (req, res) => {
  try {
    const goals = await SavingsGoal.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(goals.map(enrichGoal));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSavingsGoal = async (req, res) => {
  try {
    const goal = await SavingsGoal.findOne({ _id: req.params.id, userId: req.user._id });
    if (!goal) return res.status(404).json({ message: 'Savings goal not found' });
    Object.assign(goal, req.body);
    await goal.save();
    res.json(enrichGoal(goal));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSavingsGoal = async (req, res) => {
  try {
    const goal = await SavingsGoal.findOne({ _id: req.params.id, userId: req.user._id });
    if (!goal) return res.status(404).json({ message: 'Savings goal not found' });
    await goal.deleteOne();
    res.json({ message: 'Savings goal removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
