import { useEffect, useState } from 'react';
import api from '../lib/api';
import LessonCard from '../components/LessonCard';
import Modal from '../components/Modal';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { Input } from '../components/ui/input';

export default function Learning() {
  const [lessons, setLessons] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [savedIds, setSavedIds] = useState(new Set());
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [lessonsRes, savedRes] = await Promise.all([
        api.get('/learning'),
        api.get('/saved-ideas').catch(() => ({ data: [] })),
      ]);
      const list = Array.isArray(lessonsRes.data) ? lessonsRes.data : lessonsRes.data.lessons || [];
      setLessons(list);
      setFiltered(list);
      const saved = Array.isArray(savedRes.data) ? savedRes.data : savedRes.data.items || [];
      setSavedIds(new Set(saved.filter((s) => s.ideaType === 'learning').map((s) => s.ideaId?.toString())));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load lessons.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      lessons.filter(
        (l) =>
          l.title?.toLowerCase().includes(q) ||
          l.category?.toLowerCase().includes(q) ||
          l.summary?.toLowerCase().includes(q)
      )
    );
  }, [search, lessons]);

  const handleSave = async (lesson) => {
    const id = lesson._id || lesson.id;
    try {
      await api.post('/saved-ideas', { ideaType: 'learning', ideaId: lesson._id });
      setSavedIds((prev) => new Set([...prev, id]));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save lesson.');
    }
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Learning</h2>
        <p className="text-sm text-slate-500">Short lessons on money, business, and staying safe — read at your own pace.</p>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}

      <Input label="Search lessons" placeholder="e.g. budget, scam" value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((lesson) => (
          <LessonCard
            key={lesson._id || lesson.id}
            lesson={lesson}
            onView={setSelected}
            onSave={handleSave}
            saved={savedIds.has(lesson._id || lesson.id)}
          />
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} size="lg">
        {selected && (
          <article className="prose prose-sm max-w-none text-slate-600">
            {selected.category && (
              <span className="mb-4 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                {selected.category}
              </span>
            )}
            <div className="whitespace-pre-wrap">{selected.content}</div>
            {selected.beginnerTip && (
              <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">
                <strong>Beginner tip:</strong> {selected.beginnerTip}
              </p>
            )}
            {selected.readingTime && (
              <p className="mt-2 text-xs text-slate-400">Reading time: {selected.readingTime}</p>
            )}
          </article>
        )}
      </Modal>
    </div>
  );
}
