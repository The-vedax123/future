import Income from '../models/Income.js';
import Expense from '../models/Expense.js';
import Budget from '../models/Budget.js';
import SavingsGoal from '../models/SavingsGoal.js';
import {
  getMonthRange,
  formatMonth,
  getRecommendedAction,
  getInvestmentReadinessScore,
  getReadinessLabel,
  getDashboardMessage,
  getSavingsGoalStatus,
} from '../utils/dashboardHelpers.js';

export const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user._id;
    const { start, end } = getMonthRange();
    const month = formatMonth();

    const [incomes, expenses, budgets, savingsGoals] = await Promise.all([
      Income.find({ userId, date: { $gte: start, $lte: end } }),
      Expense.find({ userId, date: { $gte: start, $lte: end } }),
      Budget.find({ userId, month }),
      SavingsGoal.find({ userId }),
    ]);

    const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
    const monthlyBalance = totalIncome - totalExpenses;

    const categoryMap = {};
    expenses.forEach((e) => {
      categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
    });
    const expenseByCategory = Object.entries(categoryMap).map(([category, total]) => ({ category, total }));

    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const range = getMonthRange(d);
      const monthIncomes = await Income.find({ userId, date: { $gte: range.start, $lte: range.end } });
      const monthExpenses = await Expense.find({ userId, date: { $gte: range.start, $lte: range.end } });
      last6Months.push({
        month: d.toLocaleString('default', { month: 'short' }),
        income: monthIncomes.reduce((s, x) => s + x.amount, 0),
        expenses: monthExpenses.reduce((s, x) => s + x.amount, 0),
      });
    }

    const recentTransactions = [
      ...incomes.map((i) => ({ type: 'income', ...i.toObject() })),
      ...expenses.map((e) => ({ type: 'expense', ...e.toObject() })),
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8);

    const budgetProgress = await Promise.all(
      budgets.map(async (budget) => {
        const spent = expenses
          .filter((e) => e.category === budget.category)
          .reduce((sum, e) => sum + e.amount, 0);
        const percentage = budget.monthlyLimit > 0 ? Math.round((spent / budget.monthlyLimit) * 100) : 0;
        return {
          category: budget.category,
          monthlyLimit: budget.monthlyLimit,
          spent,
          remaining: budget.monthlyLimit - spent,
          percentage,
          status: percentage >= 100 ? 'exceeded' : percentage >= 80 ? 'warning' : 'ok',
        };
      })
    );

    const savingsProgress = savingsGoals.map((g) => {
      const progress = g.targetAmount > 0 ? Math.round((g.currentAmount / g.targetAmount) * 100) : 0;
      return {
        goalName: g.goalName,
        targetAmount: g.targetAmount,
        currentAmount: g.currentAmount,
        progress,
        status: getSavingsGoalStatus(g),
      };
    });

    const totalSavingsTarget = savingsGoals.reduce((s, g) => s + g.targetAmount, 0);
    const totalSavingsCurrent = savingsGoals.reduce((s, g) => s + g.currentAmount, 0);
    const overallSavingsProgress =
      totalSavingsTarget > 0 ? Math.round((totalSavingsCurrent / totalSavingsTarget) * 100) : 0;

    const hasSavingsExpense = expenses.some((e) => e.category === 'Savings');
    const expenseRatio = totalIncome > 0 ? totalExpenses / totalIncome : 1;
    const readinessScore = getInvestmentReadinessScore({
      monthlyBalance,
      hasBudget: budgets.length > 0,
      hasSavingsGoal: savingsGoals.length > 0,
      expenseRatio,
      hasSavingsExpense,
    });

    res.json({
      totalIncome,
      totalExpenses,
      monthlyBalance,
      overallSavingsProgress,
      investmentReadinessScore: readinessScore,
      investmentReadinessLabel: getReadinessLabel(readinessScore),
      expenseByCategory,
      monthlyTrend: last6Months,
      recentTransactions,
      budgetProgress,
      savingsProgress,
      recommendedAction: getRecommendedAction(monthlyBalance),
      dashboardMessage: getDashboardMessage(totalIncome, totalExpenses, monthlyBalance),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
