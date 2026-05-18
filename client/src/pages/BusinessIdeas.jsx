import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import api from '../lib/api';
import { formatKwacha } from '../lib/format';
import { Input, Select } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import BusinessIdeaCard from '../components/BusinessIdeaCard';
import Modal from '../components/Modal';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';

const emptyRecommend = {
  availableCapital: '',
  skill: 'Any',
  locationType: 'Residential area',
  goal: 'Fast cash flow',
  riskLevel: 'Low',
};

export default function BusinessIdeas() {
  const [ideas, setIdeas] = useState([]);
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
          .filter((s) => s.ideaType === 'business')
          .map((s) => s.ideaId?.toString())
      );
      setSavedIds(ids);
    } catch {
      setSavedIds(new Set());
    }
  };

  const load = async () => {
    try {
      const { data } = await api.get('/business-ideas');
      setIdeas(Array.isArray(data) ? data : []);
      await loadSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load business ideas.');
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
      const { data } = await api.post('/business-ideas/recommend', {
        availableCapital: Number(form.availableCapital) || 0,
        skill: form.skill,
        locationType: form.locationType,
        goal: form.goal,
        riskLevel: form.riskLevel,
      });
      setIdeas(Array.isArray(data) ? data : []);
      setSuccess('Here are ideas matched to your profile.');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not get recommendations.');
    } finally {
      setRecommending(false);
    }
  };

  const handleSave = async (idea) => {
    try {
      await api.post('/saved-ideas', { ideaType: 'business', ideaId: idea._id });
      setSavedIds((prev) => new Set([...prev, idea._id.toString()]));
      setSuccess('Idea saved to your list.');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save idea.');
    }
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Business ideas</h2>
        <p className="text-sm text-slate-500">Get ideas matched to your skills and budget — start small and grow.</p>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-green-600" />
            Get personalized ideas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRecommend} className="grid gap-4 md:grid-cols-2">
            <Input label="Available capital (Kwacha)" type="number" min="0" value={form.availableCapital} onChange={(e) => setForm({ ...form, availableCapital: e.target.value })} required />
            <Input label="Your main skill" value={form.skill} onChange={(e) => setForm({ ...form, skill: e.target.value })} placeholder="e.g. cooking, sales, or Any" />
            <Select label="Best location for you" value={form.locationType} onChange={(e) => setForm({ ...form, locationType: e.target.value })}>
              <option value="Residential area">Residential area</option>
              <option value="Market area">Market area</option>
              <option value="Near school/campus">Near school/campus</option>
              <option value="Roadside">Roadside</option>
              <option value="Online">Online</option>
            </Select>
            <Select label="Your goal" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>
              <option value="Fast cash flow">Fast cash flow</option>
              <option value="Low-risk side hustle">Low-risk side hustle</option>
              <option value="Long-term growth">Long-term growth</option>
              <option value="Build savings">Build savings</option>
              <option value="Learn business">Learn business</option>
            </Select>
            <Select label="Risk you accept" value={form.riskLevel} onChange={(e) => setForm({ ...form, riskLevel: e.target.value })}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Select>
            <div className="md:col-span-2">
              <Button type="submit" disabled={recommending}>
                {recommending ? <LoadingSpinner size="sm" /> : 'Recommend ideas for me'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ideas.map((idea) => (
          <BusinessIdeaCard
            key={idea._id}
            idea={idea}
            onView={setSelected}
            onSave={handleSave}
            saved={savedIds.has(idea._id?.toString())}
          />
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} size="lg">
        {selected && (
          <article className="space-y-4 text-sm text-slate-600">
            <p>{selected.description}</p>
            <p><strong>Capital needed:</strong> {formatKwacha(selected.minCapital)} – {formatKwacha(selected.maxCapital)}</p>
            <p><strong>Risk:</strong> {selected.riskLevel} · <strong>Skill:</strong> {selected.skillRequired}</p>
            <p><strong>Possible profit:</strong> {selected.possibleProfit}</p>
            {selected.startupSteps?.length > 0 && (
              <div>
                <h4 className="font-semibold text-navy mb-2">Steps to start</h4>
                <ol className="list-decimal pl-5 space-y-1">{selected.startupSteps.map((s) => <li key={s}>{s}</li>)}</ol>
              </div>
            )}
            {selected.sevenDayPlan?.length > 0 && (
              <div>
                <h4 className="font-semibold text-navy mb-2">7-day plan</h4>
                <ul className="list-disc pl-5 space-y-1">{selected.sevenDayPlan.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            )}
            {selected.pros?.length > 0 && <p><strong>Pros:</strong> {selected.pros.join(', ')}</p>}
            {selected.cons?.length > 0 && <p><strong>Cons:</strong> {selected.cons.join(', ')}</p>}
            {selected.risks && <p><strong>Risks:</strong> {selected.risks}</p>}
          </article>
        )}
      </Modal>
    </div>
  );
}
