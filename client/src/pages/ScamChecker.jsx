import { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import api from '../lib/api';
import { formatDate } from '../lib/format';
import { Textarea } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ScamChecker() {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = async () => {
    try {
      const { data } = await api.get('/scam-checks');
      setHistory(Array.isArray(data) ? data : data.checks || []);
    } catch {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadHistory(); }, []);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setAnalyzing(true);
    setError('');
    setResult(null);
    try {
      const { data } = await api.post('/scam-checks', { message });
      setResult(data);
      setMessage('');
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not analyze message.');
    } finally {
      setAnalyzing(false);
    }
  };

  const riskVariant = (level) => {
    const l = (level || '').toLowerCase();
    if (l.includes('high')) return 'error';
    if (l.includes('medium')) return 'info';
    return 'success';
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-navy">Scam checker</h2>
        <p className="text-sm text-slate-500">Paste a suspicious SMS or message before you send money. Better safe than sorry.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-green-600" />
            Check a message
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAnalyze} className="space-y-4">
            <Textarea
              label="Paste the message here"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. You won K50,000! Send K200 to claim your prize..."
              rows={5}
            />
            <Button type="submit" disabled={analyzing || !message.trim()}>
              {analyzing ? <LoadingSpinner size="sm" /> : 'Analyze message'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && <AlertMessage variant="error">{error}</AlertMessage>}

      {result && (
        <AlertMessage
          variant={riskVariant(result.riskLevel || result.risk)}
          title={`Risk: ${result.riskLevel || 'Unknown'}`}
        >
          <p>{result.explanation}</p>
          <p className="mt-2 font-medium">{result.recommendation}</p>
          {result.redFlags?.length > 0 && (
            <ul className="mt-2 list-disc pl-5 text-sm">
              {result.redFlags.map((f) => <li key={f}>{f}</li>)}
            </ul>
          )}
        </AlertMessage>
      )}

      <Card>
        <CardHeader><CardTitle>Previous checks</CardTitle></CardHeader>
        <CardContent>
          {!history.length ? (
            <p className="text-sm text-slate-500">Your checked messages will appear here.</p>
          ) : (
            <ul className="space-y-3">
              {history.map((h) => (
                <li key={h._id || h.id} className="rounded-lg border border-slate-200 p-3 text-sm">
                  <p className="line-clamp-2 text-slate-600">{h.message}</p>
                  <div className="mt-2 flex justify-between text-xs text-slate-400">
                    <span className="capitalize font-medium text-navy">{h.riskLevel || h.verdict}</span>
                    <span>{formatDate(h.createdAt)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
