import { useEffect, useState } from 'react';
import { Users, Briefcase, TrendingUp, GraduationCap, Wallet } from 'lucide-react';
import api from '../../lib/api';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import AlertMessage from '../../components/AlertMessage';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/users/stats');
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load stats.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;
  if (error) return <AlertMessage variant="error">{error}</AlertMessage>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Platform overview</h2>
        <p className="text-sm text-slate-500">Key numbers for KwachaGrow users and content.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Users" value={stats?.users ?? 0} icon={Users} variant="navy" />
        <StatCard title="Income records" value={stats?.incomes ?? 0} icon={Wallet} variant="green" />
        <StatCard title="Business ideas" value={stats?.businessIdeas ?? 0} icon={Briefcase} />
        <StatCard title="Investments" value={stats?.investmentOptions ?? 0} icon={TrendingUp} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Expense records" value={stats?.expenses ?? 0} subtitle="Across all users" />
        <StatCard title="Lessons" value={stats?.learningLessons ?? 0} icon={GraduationCap} />
      </div>
      {(stats?.activeUsers != null || stats?.newUsersThisMonth != null) && (
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.activeUsers != null && (
            <StatCard title="Active users" value={stats.activeUsers} subtitle="Last 30 days" />
          )}
          {stats.newUsersThisMonth != null && (
            <StatCard title="New this month" value={stats.newUsersThisMonth} />
          )}
        </div>
      )}
    </div>
  );
}
