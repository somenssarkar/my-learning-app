// Parallel route slot: @team
// Renders independently alongside @analytics — no blocking between slots.
// AEM Analogy: A second Parsys zone — loads independently of the analytics zone.

export default function TeamPanel() {
  const members = [
    { name: 'Jane Smith', role: 'Engineering' },
    { name: 'Ravi Kumar', role: 'Design' },
    { name: 'Maria Lopez', role: 'Product' },
  ];

  return (
    <div className="p-4 border border-orange-300 rounded-lg bg-orange-50 h-full">
      <p className="text-xs text-orange-500 font-medium mb-3">@team slot</p>
      <h2 className="text-lg font-bold text-orange-800 mb-4">Team</h2>
      <ul className="space-y-2">
        {members.map((m) => (
          <li key={m.name} className="text-sm flex justify-between">
            <span className="font-medium text-gray-700">{m.name}</span>
            <span className="text-orange-600">{m.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
