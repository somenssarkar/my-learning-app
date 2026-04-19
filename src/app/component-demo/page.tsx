// No 'use client' here = this is a Server Component by default.
// It runs ONLY on the server. Zero JS is sent to the browser for this component.

import Counter from './Counter';

console.log('I ran on the SERVER'); // Check your terminal (VS Code), NOT browser DevTools

export default function ComponentDemoPage() {
  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Exercise 1: Server vs Client</h1>

      {/* Server Component section */}
      <div className="p-4 border border-green-300 rounded-lg bg-green-50">
        <p className="text-sm text-green-600 font-medium mb-1">
          Server Component (runs on server — no JS sent to browser)
        </p>
        <p className="text-gray-700">
          This text was rendered on the server. Open your VS Code terminal —
          you will see the log there. Open browser DevTools console — nothing there.
        </p>
      </div>

      {/* Client Component nested inside Server Component — this works fine */}
      <Counter />

      {/* AEM Analogy */}
      <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-500">
        <p><strong>AEM Analogy:</strong></p>
        <p>Server Component = OSGi service (runs in AEM JVM, never in browser)</p>
        <p>Client Component = React component in AEM SPA clientlib (runs in browser)</p>
      </div>
    </main>
  );
}
