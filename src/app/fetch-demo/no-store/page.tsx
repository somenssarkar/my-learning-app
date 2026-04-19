// no-store: fetch is never cached — always hits the API on every request.
// AEM Analogy: No Dispatcher cache on this component — every request goes to publish.

export default async function NoStorePage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    cache: 'no-store',
  });
  const post = await res.json();
  const renderedAt = new Date().toISOString();

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-1">no-store (Always Fresh)</h1>
      <p className="text-sm text-gray-400 mb-6">
        AEM analogy: No Dispatcher cache — every request hits the server
      </p>

      <div className="p-4 border border-red-300 rounded-lg bg-red-50 mb-4">
        <p className="text-xs text-red-500 font-medium mb-1">Rendered at (changes every refresh)</p>
        <p className="font-mono text-sm">{renderedAt}</p>
      </div>

      <div className="p-4 border border-gray-200 rounded-lg">
        <p className="text-xs text-gray-400 mb-1">Post title from API</p>
        <p className="font-medium">{post.title}</p>
      </div>
    </main>
  );
}
