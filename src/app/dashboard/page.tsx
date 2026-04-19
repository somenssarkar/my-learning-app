// Default dashboard page — rendered in the {children} slot of layout.tsx
export default function DashboardPage() {
  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
      <p className="text-sm text-gray-500">
        Dashboard overview — the two panels below load independently via parallel routes.
      </p>
    </div>
  );
}
