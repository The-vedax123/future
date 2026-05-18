export function getMonthRange(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
  return { start, end };
}

export function formatMonth(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function getRecommendedAction(monthlyBalance) {
  if (monthlyBalance < 0) {
    return 'You are spending more than you earn. Focus on reducing expenses before investing.';
  }
  if (monthlyBalance <= 200) {
    return 'Start by building a small emergency fund and reducing unnecessary spending.';
  }
  if (monthlyBalance <= 700) {
    return 'Save part of your balance and consider a low-risk option or small business test.';
  }
  return 'You can split your money between savings, low-risk investing, and a small business test.';
}

export function getInvestmentReadinessScore({
  monthlyBalance,
  hasBudget,
  hasSavingsGoal,
  expenseRatio,
  hasSavingsExpense,
}) {
  let score = 0;
  if (monthlyBalance > 0) score += 25;
  if (hasBudget) score += 20;
  if (hasSavingsGoal) score += 20;
  if (expenseRatio < 0.8) score += 20;
  if (hasSavingsExpense) score += 15;
  return Math.min(100, score);
}

export function getReadinessLabel(score) {
  if (score >= 70) return 'Ready to Start Small';
  if (score >= 40) return 'Getting Ready';
  return 'Not Ready';
}

export function getSavingsGoalStatus(goal) {
  const now = new Date();
  const deadline = new Date(goal.deadline);
  const progress = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;

  if (progress >= 100) return 'Completed';
  const daysLeft = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
  const totalDays = Math.ceil((deadline - new Date(goal.createdAt)) / (1000 * 60 * 60 * 24)) || 1;
  const expectedProgress = ((totalDays - daysLeft) / totalDays) * 100;
  if (progress >= expectedProgress * 0.8) return 'On Track';
  return 'Behind';
}

export function getDashboardMessage(income, expenses, balance) {
  const safeSave = Math.max(0, Math.floor(balance * 0.4));
  const safeInvest = Math.max(0, Math.floor(balance * 0.27));
  const emergency = Math.max(0, balance - safeSave - safeInvest);
  return `This month you earned K${income.toLocaleString()} and spent K${expenses.toLocaleString()}. You have K${balance.toLocaleString()} remaining. You can safely save K${safeSave.toLocaleString()}, invest K${safeInvest.toLocaleString()}, and keep K${emergency.toLocaleString()} for emergencies.`;
}
