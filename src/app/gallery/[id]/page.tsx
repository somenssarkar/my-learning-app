// Full page view — shown when navigating directly to /gallery/[id]
// (hard refresh, direct URL, or opening in a new tab).
// The intercepting route takes over only when navigating FROM /gallery via a Link.

const photos = [
  { id: '1', title: 'Mountain Sunrise', description: 'A breathtaking view from 3,000m elevation at dawn.' },
  { id: '2', title: 'Ocean Calm', description: 'Still waters reflecting a golden evening sky.' },
  { id: '3', title: 'Forest Path', description: 'A quiet trail winding through an ancient forest.' },
];

export default async function PhotoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const photo = photos.find((p) => p.id === id);

  if (!photo) return <p className="p-8">Photo not found.</p>;

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{photo.title}</h1>
      <p className="text-sm text-gray-400 mb-6">Full page — shown on direct URL or hard refresh</p>

      <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-6">
        <span className="text-6xl">🖼️</span>
      </div>

      <p className="text-gray-600">{photo.description}</p>

      <p className="mt-6 text-xs text-gray-400">
        Navigate back to /gallery and click the same photo — you&apos;ll see a modal instead.
      </p>
    </main>
  );
}
