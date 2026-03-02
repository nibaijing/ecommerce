import { Metadata } from 'next';
import { db } from '@/lib/db';
import { orders, orderItems, products } from '@/lib/schema';

export const metadata: Metadata = {
  title: '订单详情',
  description: '查看订单详情',
};

async function getOrder(id: number) {
  const order = await db.select().from(orders).where((o) => o.id === id).get();

  if (!order) return null;

  const items = await db.select({
    ...orderItems,
    product: products,
  }).from(orderItems)
    .leftJoin(products, orderItems.productId === products.id)
    .where((i) => i.orderId === id);

  return { order, items };
}

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = await getOrder(Number(params.id));

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">订单未找到</h1>
          <Link href="/admin/orders" className="text-blue-600 hover:underline">
            返回订单列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href="/admin/orders" className="text-blue-600 hover:underline mb-4 inline-block">
          ← 返回订单列表
        </Link>
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h2 className="text-sm font-medium text-gray-500">订单号</h2>
              <p className="text-lg font-semibold">{order.order.id}</p>
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">邮箱</h2>
              <p className="text-lg font-semibold">{order.order.email}</p>
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">总金额</h2>
              <p className="text-lg font-semibold">${order.order.total}</p>
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">状态</h2>
              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${{
                order.order.status === 'completed' ? 'bg-green-100 text-green-800' :
                order.order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }}">
                {order.order.status}
              </span>
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">创建时间</h2>
              <p className="text-lg">{order.order.createdAt.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">订单商品</h2>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  商品
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  价格
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  数量
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  小计
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {order.items.map((item: any) => (
                <tr key={item.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.product?.image}
                        alt={item.product?.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <span className="font-medium">{item.product?.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">${item.price}</td>
                  <td className="px-4 py-3">{item.quantity}</td>
                  <td className="px-4 py-3 font-medium">${item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-50">
                <td colSpan={3} className="px-4 py-3 text-right font-semibold">
                  总计
                </td>
                <td className="px-4 py-3 font-bold text-xl">
                  ${order.order.total}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
