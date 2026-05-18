import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import api from '../lib/api';
import { formatKwacha, formatDate } from '../lib/format';
import { Input, Select } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import Modal from '../components/Modal';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { Wallet } from 'lucide-react';

const SOURCES = ['Salary', 'Allowance', 'Business income', 'Freelance work', 'Gift', 'Other'];
const emptyForm = { source: 'Salary', amount: '', date: new Date().toISOString().slice(0, 10), notes: '' };

export default function Income() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/incomes');
      setItems(Array.isArray(data) ? data : data.incomes || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load income.');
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
    setForm({
      source: item.source || 'Salary',
      amount: item.amount ?? '',
      date: item.date ? item.date.slice(0, 10) : emptyForm.date,
      notes: item.notes || '',
    });
    setEditingId(item._id || item.id);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = { ...form, amount: Number(form.amount) };
    try {
      if (editingId) {
        await api.put(`/incomes/${editingId}`, payload);
        setSuccess('Income updated.');
      } else {
        await api.post('/incomes', payload);
        setSuccess('Income added.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save income.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this income entry?')) return;
    try {
      await api.delete(`/incomes/${id}`);
      setSuccess('Income deleted.');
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
          <h2 className="text-2xl font-bold text-navy">Income</h2>
          <p className="text-sm text-slate-500">Track money coming in — salary, side jobs, and more.</p>
        </div>
        <Button onClick={openCreate} className="gap-2"><Plus className="h-4 w-4" /> Add income</Button>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      <Card>
        <CardHeader><CardTitle>Your income records</CardTitle></CardHeader>
        <CardContent>
          {!items.length ? (
            <EmptyState icon={Wallet} title="No income yet" description="Add your first income source to get started." actionLabel="Add income" onAction={openCreate} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-slate-500">
                    <th className="pb-3 font-medium">Source</th>
                    <th className="pb-3 font-medium">Amount</th>
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium w-24">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id || item.id} className="border-b border-slate-100">
                      <td className="py-3 font-medium text-navy">{item.source}</td>
                      <td className="py-3 text-green-700 font-semibold">{formatKwacha(item.amount)}</td>
                      <td className="py-3 text-slate-500">{formatDate(item.date)}</td>
                      <td className="py-3">
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => openEdit(item)}><Pencil className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(item._id || item.id)}><Trash2 className="h-4 w-4 text-red-600" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit income' : 'Add income'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select label="Income source" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} required>
            {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
          <Input label="Amount (Kwacha)" type="number" min="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          <Input label="Date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <Input label="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <Button type="submit" className="w-full">{editingId ? 'Save changes' : 'Add income'}</Button>
        </form>
      </Modal>
    </div>
  );
}
