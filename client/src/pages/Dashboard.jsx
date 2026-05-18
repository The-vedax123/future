import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, Receipt, PiggyBank, Target, Lightbulb } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '../lib/api';
import { formatKwacha } from '../lib/format';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import TransactionList from '../components/TransactionList';
import ProgressBar from '../components/ProgressBar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const COLORS = ['#16a34a', '#0f172a', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/dashboard/summary');
        setSummary(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load dashboard.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;
  if (error) return <AlertMessage variant="error">{error}</AlertMessage>;

  const expenseByCategory = summary?.expenseByCategory || [];
  const monthlyTrend = summary?.monthlyTrend || [];
  const recentTransactions = summary?.recentTransactions || [];
  const budgets = summary?.budgetProgress || [];
  const savings = summary?.savingsProgress || [];

  const pieData = expenseByCategory.map((item) => ({
    name: item.category,
    value: Number(item.total) || 0,
  }));

  const barData = monthlyTrend.map((item) => ({
    month: item.month || item.label,
    income: Number(item.income) || 0,
    expenses: Number(item.expenses) || 0,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total income" value={formatKwacha(summary?.totalIncome)} icon={Wallet} variant="green" />
        <StatCard title="Total expenses" value={formatKwacha(summary?.totalExpenses)} icon={Receipt} />
        <StatCard
          title="Balance this month"
          value={formatKwacha(summary?.monthlyBalance ?? (summary?.totalIncome - summary?.totalExpenses))}
          icon={PiggyBank}
          variant="navy"
        />
        <StatCard title="Savings progress" value={`${Math.round(summary?.overallSavingsProgress || 0)}%`} icon={Target} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Spending by category" subtitle="Where your money went this month">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatKwacha(v)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="flex h-full items-center justify-center text-sm text-slate-500">Add expenses to see this chart.</p>
          )}
        </ChartCard>

        <ChartCard title="Income vs expenses" subtitle="Monthly comparison">
          {barData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => formatKwacha(v)} />
                <Legend />
                <Bar dataKey="income" fill="#16a34a" name="Income" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#ef4444" name="Expenses" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="flex h-full items-center justify-center text-sm text-slate-500">Not enough data yet.</p>
          )}
        </ChartCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent transactions</CardTitle>
            <Link to="/expenses"><Button variant="ghost" size="sm">View all</Button></Link>
          </CardHeader>
          <CardContent>
            <TransactionList transactions={recentTransactions} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-green-600" />
              Recommended action
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              {summary?.recommendedAction || summary?.recommendation ||
                'Review your budget this week and add any missing expenses so your totals stay accurate.'}
            </p>
            <Link to="/budget" className="mt-4 inline-block">
              <Button size="sm">Check budget</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {(budgets.length > 0 || savings.length > 0) && (
        <div className="grid gap-6 md:grid-cols-2">
          {budgets.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Budget progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {budgets.slice(0, 4).map((b) => (
                  <ProgressBar
                    key={b.category}
                    label={b.category}
                    value={b.percentage || 0}
                    status={b.status || 'ok'}
                  />
                ))}
              </CardContent>
            </Card>
          )}
          {savings.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Savings goals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {savings.slice(0, 4).map((g) => (
                  <ProgressBar key={g.goalName} label={g.goalName} value={g.progress || 0} status="ok" />
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
