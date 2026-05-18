import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, PiggyBank } from 'lucide-react';
import api from '../lib/api';
import { formatKwacha } from '../lib/format';
import { Input, Select } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import Modal from '../components/Modal';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import ProgressBar from '../components/ProgressBar';
import EmptyState from '../components/EmptyState';

const CATEGORIES = [
  'Food', 'Transport', 'Airtime/Data', 'Rent', 'School', 'Clothing',
  'Entertainment', 'Family Support', 'Health', 'Business', 'Savings', 'Other',
];

const emptyForm = { category: 'Food', monthlyLimit: '' };

export default function Budget() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/budgets');
      setBudgets(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load budgets.');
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

  const openEdit = (item) => {
    setForm({ category: item.category, monthlyLimit: item.monthlyLimit });
    setEditingId(item._id);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = { ...form, monthlyLimit: Number(form.monthlyLimit) };
    try {
      if (editingId) {
        await api.put(`/budgets/${editingId}`, payload);
        setSuccess('Budget updated.');
      } else {
        await api.post('/budgets', payload);
        setSuccess('Budget set for this month.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save budget.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this budget?')) return;
    try {
      await api.delete(`/budgets/${id}`);
      setSuccess('Budget removed.');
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
          <h2 className="text-2xl font-bold text-navy">Budget</h2>
          <p className="text-sm text-slate-500">Set monthly limits per category and watch your spending.</p>
        </div>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="h-4 w-4" /> Set budget
        </Button>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      {budgets.length === 0 ? (
        <EmptyState
          icon={PiggyBank}
          title="No budgets yet"
          description="Set a monthly limit for categories like Food or Transport to stay on track."
          actionLabel="Set your first budget"
          onAction={openCreate}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {budgets.map((b) => (
            <Card key={b._id}>
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div>
                  <CardTitle className="text-lg">{b.category}</CardTitle>
                  <p className="text-sm text-slate-500">
                    {formatKwacha(b.spent || 0)} of {formatKwacha(b.monthlyLimit)}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => openEdit(b)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(b._id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <ProgressBar value={b.percentage || 0} status={b.status || 'ok'} showValue />
                {b.warningMessage && (
                  <AlertMessage variant={b.status === 'exceeded' ? 'error' : 'info'}>{b.warningMessage}</AlertMessage>
                )}
                {b.remaining != null && b.status !== 'exceeded' && (
                  <p className="text-xs text-slate-500">Remaining: {formatKwacha(Math.max(0, b.remaining))}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit budget' : 'Set budget'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} disabled={!!editingId}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Input label="Monthly limit (Kwacha)" type="number" min="0" value={form.monthlyLimit} onChange={(e) => setForm({ ...form, monthlyLimit: e.target.value })} required />
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">{editingId ? 'Save' : 'Set budget'}</Button>
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
