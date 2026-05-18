import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Target } from 'lucide-react';
import api from '../lib/api';
import { formatKwacha, formatDate } from '../lib/format';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import Modal from '../components/Modal';
import ProgressBar from '../components/ProgressBar';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const emptyForm = {
  goalName: '',
  targetAmount: '',
  currentAmount: '0',
  deadline: '',
  purpose: '',
};

export default function SavingsGoals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/savings-goals');
      setGoals(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load savings goals.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setModalOpen(true);
  };

  const openEdit = (g) => {
    setForm({
      goalName: g.goalName || '',
      targetAmount: g.targetAmount || '',
      currentAmount: g.currentAmount ?? '0',
      deadline: g.deadline ? g.deadline.slice(0, 10) : '',
      purpose: g.purpose || '',
    });
    setEditingId(g._id);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      goalName: form.goalName,
      targetAmount: Number(form.targetAmount),
      currentAmount: Number(form.currentAmount) || 0,
      deadline: form.deadline,
      purpose: form.purpose,
    };
    try {
      if (editingId) {
        await api.put(`/savings-goals/${editingId}`, payload);
        setSuccess('Goal updated.');
      } else {
        await api.post('/savings-goals', payload);
        setSuccess('Goal created.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save goal.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this savings goal?')) return;
    try {
      await api.delete(`/savings-goals/${id}`);
      setSuccess('Goal deleted.');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete.');
    }
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-navy">Savings goals</h2>
          <p className="text-sm text-slate-500">Save for school fees, a phone, or an emergency fund — one goal at a time.</p>
        </div>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="h-4 w-4" /> New goal
        </Button>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      {!goals.length ? (
        <EmptyState icon={Target} title="No savings goals" description="Create a goal and track how much you have saved." actionLabel="Create goal" onAction={openCreate} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {goals.map((g) => {
            const current = Number(g.currentAmount) || 0;
            const target = Number(g.targetAmount) || 1;
            const pct = (current / target) * 100;
            return (
              <Card key={g._id}>
                <CardContent className="pt-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-navy">{g.goalName}</h3>
                      <p className="text-sm text-slate-500">
                        {formatKwacha(current)} of {formatKwacha(target)}
                        {g.deadline && ` · due ${formatDate(g.deadline)}`}
                      </p>
                      {g.purpose && <p className="mt-1 text-xs text-slate-400">{g.purpose}</p>}
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(g)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(g._id)}><Trash2 className="h-4 w-4 text-red-600" /></Button>
                    </div>
                  </div>
                  <div className="mt-4">
                    <ProgressBar label="Progress" value={pct} status="ok" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit goal' : 'New savings goal'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Goal name" value={form.goalName} onChange={(e) => setForm({ ...form, goalName: e.target.value })} required placeholder="e.g. School fees" />
          <Input label="Target amount (Kwacha)" type="number" min="0" value={form.targetAmount} onChange={(e) => setForm({ ...form, targetAmount: e.target.value })} required />
          <Input label="Already saved (Kwacha)" type="number" min="0" value={form.currentAmount} onChange={(e) => setForm({ ...form, currentAmount: e.target.value })} />
          <Input label="Deadline" type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} required />
          <Input label="Purpose (optional)" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} placeholder="Why you are saving" />
          <Button type="submit" className="w-full">Save goal</Button>
        </form>
      </Modal>
    </div>
  );
}
