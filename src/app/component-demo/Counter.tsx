'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  console.log('I ran in the BROWSER'); // Open browser DevTools console to see this

  return (
    <div className="mt-6 p-4 border border-blue-300 rounded-lg bg-blue-50">
      <p className="text-sm text-blue-600 font-medium mb-2">
        Client Component (runs in browser — has interactivity)
      </p>
      <p className="text-2xl font-bold text-blue-800 mb-3">Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Increment
      </button>
    </div>
  );
}
