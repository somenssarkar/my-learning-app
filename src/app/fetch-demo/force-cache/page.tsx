// force-cache: fetch result is cached at build time and never refreshed.
// AEM Analogy: Dispatcher cache with no invalidation rule — stale until next build.

export default async function ForceCachePage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/2', {
    cache: 'force-cache',
  });
  const post = await res.json();
  const renderedAt = new Date().toISOString();

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-1">force-cache (Build Snapshot)</h1>
      <p className="text-sm text-gray-400 mb-6">
        AEM analogy: Dispatcher cache with no invalidation — frozen until next deploy
      </p>

      <div className="p-4 border border-green-300 rounded-lg bg-green-50 mb-4">
        <p className="text-xs text-green-600 font-medium mb-1">Rendered at (frozen after build)</p>
        <p className="font-mono text-sm">{renderedAt}</p>
      </div>

      <div className="p-4 border border-gray-200 rounded-lg">
        <p className="text-xs text-gray-400 mb-1">Post title from API</p>
        <p className="font-medium">{post.title}</p>
      </div>
    </main>
  );
}
