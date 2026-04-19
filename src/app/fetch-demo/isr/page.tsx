// revalidate: 60 — page is cached but refreshed in the background every 60 seconds.
// AEM Analogy: Dispatcher cache with a TTL-based invalidation rule.

export const revalidate = 60; // ISR: regenerate this page every 60 seconds

export default async function ISRPage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/3');
  const post = await res.json();
  const renderedAt = new Date().toISOString();

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-1">revalidate: 60 (ISR)</h1>
      <p className="text-sm text-gray-400 mb-6">
        AEM analogy: Dispatcher TTL cache — served stale, refreshed in background after 60s
      </p>

      <div className="p-4 border border-blue-300 rounded-lg bg-blue-50 mb-4">
        <p className="text-xs text-blue-600 font-medium mb-1">
          Rendered at (updates every 60s in production)
        </p>
        <p className="font-mono text-sm">{renderedAt}</p>
      </div>

      <div className="p-4 border border-gray-200 rounded-lg">
        <p className="text-xs text-gray-400 mb-1">Post title from API</p>
        <p className="font-medium">{post.title}</p>
      </div>

      <p className="mt-6 text-xs text-gray-400">
        Note: In dev mode (pnpm dev) all pages behave like no-store. Run pnpm build &amp;&amp; pnpm
        start to see caching differences.
      </p>
    </main>
  );
}
