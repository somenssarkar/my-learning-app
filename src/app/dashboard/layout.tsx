// Dashboard layout with two parallel route slots: @analytics and @team.
// Both slots render simultaneously — neither blocks the other.
// If @analytics is slow (e.g. DB query), @team still renders immediately.

export default function DashboardLayout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;  // maps to @analytics/page.tsx
  team: React.ReactNode;       // maps to @team/page.tsx
}) {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Exercise 4A: Parallel Routes</h1>
      <p className="text-sm text-gray-400 mb-6">
        Both panels below are independent slots — neither waits for the other.
      </p>

      {/* children = dashboard/page.tsx */}
      <div className="mb-6">{children}</div>

      {/* Two parallel slots rendered side by side */}
      <div className="grid grid-cols-2 gap-4">
        {analytics}
        {team}
      </div>

      <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-500">
        <p><strong>AEM Analogy:</strong> Each slot = a separate Parsys zone on the page.</p>
        <p>If one zone&apos;s data is slow, the other still renders — no full-page blocking.</p>
      </div>
    </main>
  );
}
