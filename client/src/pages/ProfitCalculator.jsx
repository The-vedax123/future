import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import api from '../lib/api';
import { formatKwacha, formatDate } from '../lib/format';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';

const emptyForm = {
  productName: '',
  buyingCost: '',
  sellingPrice: '',
  quantity: '1',
  transportCost: '0',
  packagingCost: '0',
  otherExpenses: '0',
};

export default function ProfitCalculator() {
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = async () => {
    try {
      const { data } = await api.get('/profit-calculations');
      setHistory(Array.isArray(data) ? data : []);
    } catch {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadHistory(); }, []);

  const handleCalculate = async (e) => {
    e.preventDefault();
    setCalculating(true);
    setError('');
    setResult(null);
    const payload = {
      productName: form.productName,
      buyingCost: Number(form.buyingCost),
      sellingPrice: Number(form.sellingPrice),
      quantity: Number(form.quantity) || 1,
      transportCost: Number(form.transportCost) || 0,
      packagingCost: Number(form.packagingCost) || 0,
      otherExpenses: Number(form.otherExpenses) || 0,
    };
    try {
      const { data } = await api.post('/profit-calculations', payload);
      setResult(data);
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not calculate profit.');
    } finally {
      setCalculating(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/profit-calculations/${id}`);
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete.');
    }
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Profit calculator</h2>
        <p className="text-sm text-slate-500">See how much you earn when you sell something — great for market traders and small shops.</p>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Calculate profit</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleCalculate} className="space-y-4">
              <Input label="Product name" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} required placeholder="e.g. Tomatoes" />
              <Input label="Buying cost (per unit, Kwacha)" type="number" min="0" value={form.buyingCost} onChange={(e) => setForm({ ...form, buyingCost: e.target.value })} required />
              <Input label="Selling price (per unit, Kwacha)" type="number" min="0" value={form.sellingPrice} onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })} required />
              <Input label="Quantity sold" type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
              <Input label="Transport cost (total)" type="number" min="0" value={form.transportCost} onChange={(e) => setForm({ ...form, transportCost: e.target.value })} />
              <Input label="Packaging cost (total)" type="number" min="0" value={form.packagingCost} onChange={(e) => setForm({ ...form, packagingCost: e.target.value })} />
              <Input label="Other expenses (total)" type="number" min="0" value={form.otherExpenses} onChange={(e) => setForm({ ...form, otherExpenses: e.target.value })} />
              <Button type="submit" className="w-full" disabled={calculating}>
                {calculating ? <LoadingSpinner size="sm" /> : 'Calculate & save'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {result && (
          <Card className="border-green-200 bg-green-50">
            <CardHeader><CardTitle>Results</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-lg font-bold text-green-800">Net profit: {formatKwacha(result.netProfit)}</p>
              <p className="text-sm text-slate-600">Total revenue: {formatKwacha(result.totalRevenue)}</p>
              <p className="text-sm text-slate-600">Total cost: {formatKwacha(result.totalCost)}</p>
              <p className="text-sm text-slate-600">Profit margin: {result.profitMargin}%</p>
              {result.advice && (
                <AlertMessage variant={result.profitMargin < 0 ? 'error' : 'info'}>{result.advice}</AlertMessage>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader><CardTitle>History</CardTitle></CardHeader>
        <CardContent>
          {!history.length ? (
            <p className="text-sm text-slate-500">Your past calculations will appear here.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {history.map((h) => (
                <li key={h._id} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <span className="font-medium text-navy">{h.productName}</span>
                  <span className="text-green-700 font-semibold">{formatKwacha(h.netProfit)}</span>
                  <span className="text-slate-400">{formatDate(h.createdAt)}</span>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(h._id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
