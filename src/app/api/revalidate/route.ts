// Route Handler — simulates an AEM Replication Agent webhook.
// When AEM publishes a Content Fragment, it fires a POST to this endpoint.
// Next.js then invalidates the cached page and regenerates it on next request.
//
// AEM Analogy: AEM Replication Agent → Dispatcher flush → cache cleared for that path.
//
// Usage:
//   GET  /api/revalidate?path=/articles          — revalidate the articles list
//   GET  /api/revalidate?path=/articles/intro-to-rag — revalidate a single article

import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path');

  if (!path) {
    return NextResponse.json(
      { error: 'Missing path parameter. Usage: /api/revalidate?path=/articles' },
      { status: 400 }
    );
  }

  revalidatePath(path);

  return NextResponse.json({
    revalidated: true,
    path,
    timestamp: new Date().toISOString(),
    message: `Cache cleared for ${path} — next request will regenerate the page.`,
  });
}
