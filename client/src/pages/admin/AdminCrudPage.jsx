import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import api from '../../lib/api';
import { Input, Textarea, Select } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import Modal from '../../components/Modal';
import AlertMessage from '../../components/AlertMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function AdminCrudPage({
  title,
  description,
  endpoint,
  fields,
  emptyForm,
  renderRow,
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get(endpoint);
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [endpoint]);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    const next = { ...emptyForm };
    fields.forEach((f) => {
      next[f.name] = item[f.name] ?? '';
    });
    setForm(next);
    setEditingId(item._id || item.id);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    fields.forEach((f) => {
      if (f.type === 'number') payload[f.name] = Number(form[f.name]) || 0;
    });
    try {
      if (editingId) {
        await api.put(`${endpoint}/${editingId}`, payload);
        setSuccess('Updated.');
      } else {
        await api.post(endpoint, payload);
        setSuccess('Created.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    try {
      await api.delete(`${endpoint}/${id}`);
      setSuccess('Deleted.');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete.');
    }
  };

  const renderField = (field) => {
    const props = {
      key: field.name,
      label: field.label,
      value: form[field.name],
      onChange: (e) => setForm({ ...form, [field.name]: e.target.value }),
      required: field.required,
    };
    if (field.type === 'textarea') return <Textarea {...props} />;
    if (field.type === 'select') {
      return (
        <Select {...props}>
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Select>
      );
    }
    return <Input {...props} type={field.type || 'text'} />;
  };

  if (loading) return <LoadingSpinner className="py-20" size="lg" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-navy">{title}</h2>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        <Button onClick={openCreate} className="gap-2"><Plus className="h-4 w-4" /> Add new</Button>
      </div>

      {error && <AlertMessage variant="error" onClose={() => setError('')}>{error}</AlertMessage>}
      {success && <AlertMessage variant="success" onClose={() => setSuccess('')}>{success}</AlertMessage>}

      <Card>
        <CardHeader><CardTitle>All items</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-slate-500">
                  {renderRow.headers.map((h) => (
                    <th key={h} className="pb-3 font-medium">{h}</th>
                  ))}
                  <th className="pb-3 w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id || item.id} className="border-b border-slate-100">
                    {renderRow.cells(item)}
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
        </CardContent>
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit' : 'Create'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map(renderField)}
          <Button type="submit" className="w-full">Save</Button>
        </form>
      </Modal>
    </div>
  );
}
