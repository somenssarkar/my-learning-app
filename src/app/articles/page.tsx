// Server Component — no 'use client'.
// Reads the mock AEM CF export directly on the server and renders the article list.
// AEM Analogy: AEM List component backed by a Content Fragment model query.

import Link from 'next/link';
import articles from '../../../data/articles.json';

export default function ArticlesPage() {
  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Articles</h1>
      <p className="text-sm text-gray-400 mb-2">
        Source: <code className="bg-gray-100 px-1 rounded">data/articles.json</code> —
        simulated AEM Content Fragment export
      </p>
      <p className="text-xs text-gray-400 mb-8">
        AEM Analogy: AEM GraphQL → paginated CF list → rendered by a Next.js Server Component
      </p>

      <ul className="space-y-4">
        {articles.map((article) => (
          <li key={article._path}>
            <Link href={`/articles/${article.slug}`}>
              <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md hover:border-blue-300 transition-all">
                {/* _model — like AEM CF model name */}
                <p className="text-xs text-gray-400 mb-1">
                  {article._model} · {article._path}
                </p>

                <h2 className="text-lg font-semibold text-blue-700 mb-1">{article.title}</h2>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{article.body}</p>

                <div className="flex items-center justify-between">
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
                  <span className="text-xs text-gray-400">
                    {article.author} · {article.publishedDate}
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
