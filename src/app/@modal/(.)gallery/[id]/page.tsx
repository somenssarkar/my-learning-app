'use client';

// Intercepting route — catches navigation to /gallery/[id] when coming FROM /gallery.
// Shows a modal instead of the full page.
// (.) means "intercept at the same level" — here it intercepts /gallery/[id].
// Hard refreshing /gallery/[id] directly bypasses this and shows the full page instead.
//
// AEM Analogy: AEM dialog overlay — intercepts a click to show inline UI
// without destroying the underlying page.

import { useRouter } from 'next/navigation';

const photos = [
  { id: '1', title: 'Mountain Sunrise', description: 'A breathtaking view from 3,000m elevation at dawn.' },
  { id: '2', title: 'Ocean Calm', description: 'Still waters reflecting a golden evening sky.' },
  { id: '3', title: 'Forest Path', description: 'A quiet trail winding through an ancient forest.' },
];

export default function PhotoModal({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();

  // Unwrap params — in Next.js 15+ params is a Promise
  const [photo, setPhoto] = React.useState<(typeof photos)[0] | null>(null);

  React.useEffect(() => {
    params.then(({ id }) => {
      setPhoto(photos.find((p) => p.id === id) ?? null);
    });
  }, [params]);

  if (!photo) return null;

  return (
    <>
      {/* Backdrop — click to close and go back */}
      <div
        className="fixed inset-0 bg-black/60 z-40"
        onClick={() => router.back()}
      />

      {/* Modal card */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-bold">{photo.title}</h2>
            <button
              onClick={() => router.back()}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="w-full h-40 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg mb-4 flex items-center justify-center">
            <span className="text-4xl">🖼️</span>
          </div>

          <p className="text-gray-600 text-sm mb-4">{photo.description}</p>

          <p className="text-xs text-gray-400">
            This is an intercepted route — you&apos;re still on /gallery, not /gallery/{photo.id}.
            Try refreshing this page to see the full-page version instead.
          </p>
        </div>
      </div>
    </>
  );
}

// Need React imported for useState/useEffect
import React from 'react';
