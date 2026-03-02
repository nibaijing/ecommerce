import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '首页',
  description: '欢迎来到我们的在线商店',
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            🛒 电商
          </Link>
          <div className="space-x-4 flex items-center">
            <Link href="/products" className="text-gray-600 hover:text-blue-600">
              商品
            </Link>
            <Link href="/cart" className="text-gray-600 hover:text-blue-600">
              购物车
            </Link>
            <Link href="/search" className="text-gray-600 hover:text-blue-600">
              搜索
            </Link>
            <Link href="/admin" className="text-gray-600 hover:text-blue-600">
              管理
            </Link>
            <form action="/search" method="get" className="flex">
              <input
                type="text"
                name="q"
                placeholder="搜索商品..."
                className="px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition-colors"
              >
                🔍
              </button>
            </form>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            欢迎来到我们的在线商店
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            发现精选商品，享受优质购物体验
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 text-white py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors text-lg"
          >
            开始购物
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: '精选商品',
              description: '我们精心挑选了各种优质商品，满足您的各种需求',
              icon: '🛍️',
            },
            {
              title: '优质服务',
              description: '我们提供专业的客户服务，确保您的购物体验完美无缺',
              icon: '🤝',
            },
            {
              title: '快速配送',
              description: '快速、可靠的配送服务，让您的商品尽快送达',
              icon: '🚚',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>© 2026 电商. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
