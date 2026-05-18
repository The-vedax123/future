import { useEffect, useState } from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import api from '../lib/api';
import { formatDate } from '../lib/format';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const typeLabels = { business: 'Business idea', investment: 'Investment', learning: 'Lesson' };

export default function SavedIdeas() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/saved-ideas');
      setItems(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load saved items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/saved-ideas/${id}`);
      setSuccess('Removed from saved.');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not remove.');
    }
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Saved ideas</h2>
        <p className="text-sm text-slate-500">Business ideas, investments, and lessons you bookmarked for later.</p>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      <Card>
        <CardHeader><CardTitle>Your bookmarks</CardTitle></CardHeader>
        <CardContent>
          {!items.length ? (
            <EmptyState
              icon={Bookmark}
              title="Nothing saved yet"
              description="Save ideas from Business, Investments, or Learning pages."
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map((item) => (
                <li key={item._id || item.id} className="flex items-center justify-between py-4">
                  <div>
                    <span className="text-xs font-medium text-green-700">{typeLabels[item.ideaType] || item.ideaType}</span>
                    <p className="font-medium text-navy">{item.details?.title || item.details?.goalName || 'Saved item'}</p>
                    <p className="text-xs text-slate-400">{formatDate(item.createdAt)}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(item._id || item.id)}>
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
