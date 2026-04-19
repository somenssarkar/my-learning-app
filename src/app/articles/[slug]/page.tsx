// Dynamic route — renders a single article by slug.
// generateStaticParams tells Next.js to pre-render ALL article pages at build time.
// AEM Analogy: AEM static page pre-rendering — every CF gets its own cached HTML.

import { notFound } from 'next/navigation';
import Link from 'next/link';
import articles from '../../../../data/articles.json';

// Pre-generate a static HTML page for every article at build time.
// AEM Analogy: AEM Dispatcher pre-warming — all pages cached before first visitor.
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) notFound();

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <Link href="/articles" className="text-sm text-blue-500 hover:underline mb-6 block">
        ← Back to Articles
      </Link>

      {/* CF metadata — mirrors AEM CF _path and _model */}
      <div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded text-xs text-gray-400 font-mono">
        <p>_path: {article._path}</p>
        <p>_model: {article._model}</p>
      </div>

      <h1 className="text-3xl font-bold mb-2">{article.title}</h1>

      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm text-gray-500">{article.author}</span>
        <span className="text-gray-300">·</span>
        <span className="text-sm text-gray-500">{article.publishedDate}</span>
        <span className="text-gray-300">·</span>
        <div className="flex gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="text-gray-700 leading-relaxed">{article.body}</p>

      <div className="mt-8 p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-500">
        <p><strong>AEM Analogy:</strong></p>
        <p>generateStaticParams = AEM Dispatcher pre-warming all CF detail pages at activation.</p>
        <p>notFound() = AEM 404 handler when a CF _path does not exist.</p>
      </div>
    </main>
  );
}
