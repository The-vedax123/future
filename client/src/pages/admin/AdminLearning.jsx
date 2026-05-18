import AdminCrudPage from './AdminCrudPage';

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'category', label: 'Category', required: true },
  { name: 'summary', label: 'Summary', type: 'textarea', required: true },
  { name: 'content', label: 'Content', type: 'textarea', required: true },
  { name: 'readingTime', label: 'Reading time', required: true, placeholder: 'e.g. 5 min' },
  { name: 'beginnerTip', label: 'Beginner tip', type: 'textarea' },
];

const emptyForm = {
  title: '',
  category: '',
  summary: '',
  content: '',
  readingTime: '5 min',
  beginnerTip: '',
};

export default function AdminLearning() {
  return (
    <AdminCrudPage
      title="Learning lessons"
      description="Manage financial literacy lessons."
      endpoint="/learning"
      fields={fields}
      emptyForm={emptyForm}
      renderRow={{
        headers: ['Title', 'Category', 'Reading time'],
        cells: (item) => (
          <>
            <td className="py-3 font-medium text-navy">{item.title}</td>
            <td className="py-3">{item.category}</td>
            <td className="py-3 text-slate-500">{item.readingTime}</td>
          </>
        ),
      }}
    />
  );
}
