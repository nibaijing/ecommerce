import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '结账成功',
  description: '感谢您的购买',
};

export default function CheckoutSuccess({
  searchParams,
}: {
  searchParams: { orderId?: string };
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">结账成功！</h1>
        <p className="text-gray-600 mb-6">
          感谢您的购买！订单号：{searchParams.orderId || 'N/A'}
        </p>
        <div className="space-x-4">
          <a
            href="/products"
            className="inline-block bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
          >
            继续购物
          </a>
          <a
            href="/cart"
            className="inline-block bg-gray-200 text-gray-800 py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors"
          >
            查看购物车
          </a>
        </div>
      </div>
    </div>
  );
}
