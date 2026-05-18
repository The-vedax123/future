import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import api from '../lib/api';
import { formatKwacha } from '../lib/format';
import { Input, Select } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import InvestmentOptionCard from '../components/InvestmentOptionCard';
import Modal from '../components/Modal';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';

const emptyRecommend = {
  availableMoney: '',
  riskLevel: 'Low',
  goal: 'Build savings',
  timePeriod: '1-2 years',
};

export default function InvestmentOptions() {
  const [options, setOptions] = useState([]);
  const [savedIds, setSavedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [recommending, setRecommending] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyRecommend);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadSaved = async () => {
    try {
      const { data } = await api.get('/saved-ideas');
      const ids = new Set(
        (Array.isArray(data) ? data : [])
          .filter((s) => s.ideaType === 'investment')
          .map((s) => s.ideaId?.toString())
      );
      setSavedIds(ids);
    } catch {
      setSavedIds(new Set());
    }
  };

  const load = async () => {
    try {
      const { data } = await api.get('/investment-options');
      setOptions(Array.isArray(data) ? data : []);
      await loadSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load investment options.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleRecommend = async (e) => {
    e.preventDefault();
    setRecommending(true);
    setError('');
    try {
      const { data } = await api.post('/investment-options/recommend', {
        availableMoney: Number(form.availableMoney) || 0,
        riskLevel: form.riskLevel,
        goal: form.goal,
        timePeriod: form.timePeriod,
      });
      setOptions(Array.isArray(data) ? data : []);
      setSuccess('Here are options matched to your profile.');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not get recommendations.');
    } finally {
      setRecommending(false);
    }
  };

  const handleSave = async (option) => {
    try {
      await api.post('/saved-ideas', { ideaType: 'investment', ideaId: option._id });
      setSavedIds((prev) => new Set([...prev, option._id.toString()]));
      setSuccess('Option saved to your list.');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save.');
    }
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Investment options</h2>
        <p className="text-sm text-slate-500">Learn about ways to grow money — matched to your risk level and goals.</p>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-green-600" />
            Find options for you
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRecommend} className="grid gap-4 md:grid-cols-2">
            <Input label="Amount to invest (Kwacha)" type="number" min="0" value={form.availableMoney} onChange={(e) => setForm({ ...form, availableMoney: e.target.value })} required />
            <Select label="Risk level" value={form.riskLevel} onChange={(e) => setForm({ ...form, riskLevel: e.target.value })}>
              <option value="Low">Low — safety first</option>
              <option value="Medium">Medium — some risk is OK</option>
              <option value="High">High — can handle ups and downs</option>
            </Select>
            <Select label="Your goal" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>
              <option value="Build savings">Build savings</option>
              <option value="Emergency fund">Emergency fund</option>
              <option value="Long-term growth">Long-term growth</option>
              <option value="Extra income">Extra income</option>
            </Select>
            <Select label="Time period" value={form.timePeriod} onChange={(e) => setForm({ ...form, timePeriod: e.target.value })}>
              <option value="Short term">Short term</option>
              <option value="1-2 years">1–2 years</option>
              <option value="3-5 years">3–5 years</option>
              <option value="5+ years">5+ years</option>
            </Select>
            <div className="md:col-span-2">
              <Button type="submit" disabled={recommending}>
                {recommending ? <LoadingSpinner size="sm" /> : 'Recommend investments'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((opt) => (
          <InvestmentOptionCard
            key={opt._id}
            option={opt}
            onView={setSelected}
            onSave={handleSave}
            saved={savedIds.has(opt._id?.toString())}
          />
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} size="lg">
        {selected && (
          <article className="space-y-4 text-sm text-slate-600">
            <p>{selected.description}</p>
            {selected.riskLevel && <p><strong>Risk level:</strong> {selected.riskLevel}</p>}
            {selected.minimumAmount != null && <p><strong>Minimum:</strong> {formatKwacha(selected.minimumAmount)}</p>}
            {selected.bestFor && <p><strong>Best for:</strong> {selected.bestFor}</p>}
            {selected.howItWorks && <p><strong>How it works:</strong> {selected.howItWorks}</p>}
            {selected.pros?.length > 0 && (
              <div>
                <strong className="text-navy">Pros</strong>
                <ul className="mt-1 list-disc pl-5">{selected.pros.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            )}
            {selected.cons?.length > 0 && (
              <div>
                <strong className="text-navy">Cons</strong>
                <ul className="mt-1 list-disc pl-5">{selected.cons.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            )}
            {selected.beginnerTip && (
              <p className="rounded-lg bg-green-50 p-3 text-green-800"><strong>Tip:</strong> {selected.beginnerTip}</p>
            )}
          </article>
        )}
      </Modal>
    </div>
  );
}
