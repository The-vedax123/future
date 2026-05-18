import AdminCrudPage from './AdminCrudPage';

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'minimumAmount', label: 'Minimum amount', type: 'number', required: true },
  {
    name: 'riskLevel',
    label: 'Risk level',
    type: 'select',
    required: true,
    options: [
      { value: 'Low', label: 'Low' },
      { value: 'Medium', label: 'Medium' },
      { value: 'High', label: 'High' },
    ],
  },
  { name: 'bestFor', label: 'Best for' },
  { name: 'howItWorks', label: 'How it works', type: 'textarea' },
  { name: 'beginnerTip', label: 'Beginner tip', type: 'textarea' },
];

const emptyForm = {
  title: '',
  description: '',
  minimumAmount: '',
  riskLevel: 'Low',
  bestFor: '',
  howItWorks: '',
  beginnerTip: '',
};

export default function AdminInvestments() {
  return (
    <AdminCrudPage
      title="Investment options"
      description="Manage investment content for users."
      endpoint="/investment-options"
      fields={fields}
      emptyForm={emptyForm}
      renderRow={{
        headers: ['Title', 'Minimum', 'Risk'],
        cells: (item) => (
          <>
            <td className="py-3 font-medium text-navy">{item.title}</td>
            <td className="py-3">K{Number(item.minimumAmount || 0).toLocaleString()}</td>
            <td className="py-3">{item.riskLevel}</td>
          </>
        ),
      }}
    />
  );
}
