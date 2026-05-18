import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Receipt } from 'lucide-react';
import api from '../lib/api';
import { formatKwacha, formatDate } from '../lib/format';
import { Input, Select } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import Modal from '../components/Modal';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const CATEGORIES = [
  'Food', 'Transport', 'Airtime/Data', 'Rent', 'School', 'Clothing',
  'Entertainment', 'Family Support', 'Health', 'Business', 'Savings', 'Other',
];

const PAYMENT_METHODS = ['Cash', 'Mobile Money', 'Bank Card', 'Bank Transfer', 'Other'];

const emptyForm = {
  amount: '',
  category: 'Food',
  paymentMethod: 'Mobile Money',
  date: new Date().toISOString().slice(0, 10),
  notes: '',
};

export default function Expenses() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/expenses');
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load expenses.');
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
      amount: item.amount || '',
      category: item.category || 'Food',
      paymentMethod: item.paymentMethod || 'Mobile Money',
      date: item.date ? item.date.slice(0, 10) : emptyForm.date,
      notes: item.notes || '',
    });
    setEditingId(item._id);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = { ...form, amount: Number(form.amount) };
    try {
      if (editingId) {
        await api.put(`/expenses/${editingId}`, payload);
        setSuccess('Expense updated.');
      } else {
        await api.post('/expenses', payload);
        setSuccess('Expense added.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save expense.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this expense?')) return;
    try {
      await api.delete(`/expenses/${id}`);
      setSuccess('Expense deleted.');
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
          <h2 className="text-2xl font-bold text-navy">Expenses</h2>
          <p className="text-sm text-slate-500">Track what you spend — food, transport, airtime, and more.</p>
        </div>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="h-4 w-4" /> Add expense
        </Button>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      <Card>
        <CardHeader><CardTitle>Your expense records</CardTitle></CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <EmptyState icon={Receipt} title="No expenses yet" description="Add your first expense to see where your money goes." actionLabel="Add expense" onAction={openCreate} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-slate-500">
                    <th className="pb-3 font-medium">Category</th>
                    <th className="pb-3 font-medium">Payment</th>
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium text-right">Amount</th>
                    <th className="pb-3 w-24" />
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id} className="border-b border-slate-50">
                      <td className="py-3 font-medium text-navy">{item.category}</td>
                      <td className="py-3 text-slate-600">{item.paymentMethod}</td>
                      <td className="py-3 text-slate-600">{formatDate(item.date)}</td>
                      <td className="py-3 text-right font-semibold text-red-600">{formatKwacha(item.amount)}</td>
                      <td className="py-3 text-right">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(item)}><Pencil className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(item._id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit expense' : 'Add expense'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Amount (Kwacha)" type="number" min="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          <Select label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Select label="Payment method" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
            {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </Select>
          <Input label="Date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <Input label="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">{editingId ? 'Save changes' : 'Add expense'}</Button>
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
