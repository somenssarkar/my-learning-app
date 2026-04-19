// Parallel route slot: @analytics
// This renders independently alongside @team in the dashboard layout.
// AEM Analogy: One Parsys zone on the page — renders independently of other zones.

export default function AnalyticsPanel() {
  return (
    <div className="p-4 border border-purple-300 rounded-lg bg-purple-50 h-full">
      <p className="text-xs text-purple-500 font-medium mb-3">@analytics slot</p>
      <h2 className="text-lg font-bold text-purple-800 mb-4">Analytics</h2>
      <div className="space-y-2">
        {[
          { label: 'Page Views', value: '12,430' },
          { label: 'Unique Visitors', value: '4,210' },
          { label: 'Bounce Rate', value: '38%' },
        ].map((stat) => (
          <div key={stat.label} className="flex justify-between text-sm">
            <span className="text-gray-600">{stat.label}</span>
            <span className="font-semibold text-purple-700">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
