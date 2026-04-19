// Gallery list page — clicking a photo triggers the intercepting route (modal).
// Direct navigation to /gallery/[id] shows the full page instead.

import Link from 'next/link';

const photos = [
  { id: '1', title: 'Mountain Sunrise' },
  { id: '2', title: 'Ocean Calm' },
  { id: '3', title: 'Forest Path' },
];

export default function GalleryPage() {
  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Exercise 4B: Intercepting Routes</h1>
      <p className="text-sm text-gray-400 mb-6">
        Click a photo → modal appears (intercepted route). Hard refresh /gallery/[id] → full page.
      </p>

      <div className="grid grid-cols-3 gap-4">
        {photos.map((photo) => (
          <Link key={photo.id} href={`/gallery/${photo.id}`}>
            <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-full h-24 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-3xl">🖼️</span>
              </div>
              <p className="text-xs text-center text-gray-600 py-2 px-1">{photo.title}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-500">
        <p><strong>AEM Analogy:</strong> Clicking a component in SPA Editor opens a dialog overlay.</p>
        <p>The underlying page stays — the overlay intercepts, not replaces.</p>
      </div>
    </main>
  );
}
