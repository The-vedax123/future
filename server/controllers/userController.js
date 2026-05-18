import User from '../models/User.js';
import Income from '../models/Income.js';
import Expense from '../models/Expense.js';
import SavingsGoal from '../models/SavingsGoal.js';

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const isOwner = req.user._id.toString() === req.params.id;
    if (!isAdmin && !isOwner) return res.status(403).json({ message: 'Not authorized' });

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { fullName, email, password } = req.body;
    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (password) user.password = password;
    await user.save();

    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await Income.deleteMany({ userId: user._id });
    await Expense.deleteMany({ userId: user._id });
    await SavingsGoal.deleteMany({ userId: user._id });
    await user.deleteOne();
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminStats = async (req, res) => {
  try {
    const [userCount, incomeCount, expenseCount, businessCount, investmentCount, learningCount] =
      await Promise.all([
        User.countDocuments({ role: 'user' }),
        Income.countDocuments(),
        Expense.countDocuments(),
        (await import('../models/BusinessIdea.js')).default.countDocuments(),
        (await import('../models/InvestmentOption.js')).default.countDocuments(),
        (await import('../models/LearningContent.js')).default.countDocuments(),
      ]);
    res.json({
      users: userCount,
      incomes: incomeCount,
      expenses: expenseCount,
      businessIdeas: businessCount,
      investmentOptions: investmentCount,
      learningLessons: learningCount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
