import AdminCrudPage from './AdminCrudPage';

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'minCapital', label: 'Min capital', type: 'number', required: true },
  { name: 'maxCapital', label: 'Max capital', type: 'number', required: true },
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
  { name: 'skillRequired', label: 'Skill required', required: true },
  { name: 'possibleProfit', label: 'Possible profit', required: true },
  { name: 'risks', label: 'Risks', type: 'textarea' },
  { name: 'budgetBreakdown', label: 'Budget breakdown' },
];

const emptyForm = {
  title: '',
  description: '',
  minCapital: '',
  maxCapital: '',
  riskLevel: 'Low',
  skillRequired: '',
  possibleProfit: '',
  risks: '',
  budgetBreakdown: '',
};

export default function AdminBusinessIdeas() {
  return (
    <AdminCrudPage
      title="Business ideas"
      description="Manage business ideas shown to users."
      endpoint="/business-ideas"
      fields={fields}
      emptyForm={emptyForm}
      renderRow={{
        headers: ['Title', 'Capital', 'Risk'],
        cells: (item) => (
          <>
            <td className="py-3 font-medium text-navy">{item.title}</td>
            <td className="py-3">K{item.minCapital?.toLocaleString()} – K{item.maxCapital?.toLocaleString()}</td>
            <td className="py-3">{item.riskLevel}</td>
          </>
        ),
      }}
    />
  );
}
