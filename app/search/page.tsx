import { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

async function SearchResults({ query }: { query: string }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/products?q=${encodeURIComponent(query)}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  const products = await res.json();

  if (products.length === 0) {
    return (
      <div className="text-center py-8 text-gray-600">
        未找到匹配的商品
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product: any) => (
        <Link
          key={product.id}
          href={`/products/${product.slug}`}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h2>
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-gray-900">${product.price}</span>
              <span className="text-sm text-gray-500">库存: {product.stock}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function SearchPage({ searchParams }: { searchParams: { q: string } }) {
  const query = searchParams.q || '';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          搜索: {query}
        </h1>
        {query ? (
          <Suspense fallback={<div>搜索中...</div>}>
            <SearchResults query={query} />
          </Suspense>
        ) : (
          <div className="text-center py-8 text-gray-600">
            请输入搜索关键词
          </div>
        )}
      </div>
    </div>
  );
}
