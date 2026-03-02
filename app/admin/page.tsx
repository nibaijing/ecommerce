import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '管理后台',
  description: '管理商店内容',
};

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">管理后台</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/admin/products"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-4">📦</div>
            <h2 className="text-xl font-semibold mb-2">商品管理</h2>
            <p className="text-gray-600">添加、编辑和删除商品</p>
          </Link>
          <Link
            href="/admin/orders"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-4">📋</div>
            <h2 className="text-xl font-semibold mb-2">订单管理</h2>
            <p className="text-gray-600">查看和管理所有订单</p>
          </Link>
          <Link
            href="/admin/stats"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-xl font-semibold mb-2">统计概览</h2>
            <p className="text-gray-600">查看商店统计数据</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
