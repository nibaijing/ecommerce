import { Metadata } from 'next';
import { db } from '@/lib/db';
import { products, orders } from '@/lib/schema';

export const metadata: Metadata = {
  title: '统计概览',
  description: '查看商店统计信息',
};

async function getStats() {
  const [productCount, orderCount, totalRevenue] = await Promise.all([
    db.select({ count: products.id }).from(products),
    db.select({ count: orders.id }).from(orders),
    db.select({ total: orders.total }).from(orders),
  ]);

  return {
    productCount: productCount.length,
    orderCount: orderCount.length,
    totalRevenue: totalRevenue.reduce((sum, item) => sum + item.total, 0),
  };
}

export default async function AdminStatsPage() {
  const stats = await getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">统计概览</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {stats.productCount}
            </div>
            <div className="text-gray-600">商品总数</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl font-bold text-green-600 mb-2">
              {stats.orderCount}
            </div>
            <div className="text-gray-600">订单总数</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl font-bold text-purple-600 mb-2">
              ${stats.totalRevenue}
            </div>
            <div className="text-gray-600">总营收</div>
          </div>
        </div>
      </div>
    </div>
  );
}
