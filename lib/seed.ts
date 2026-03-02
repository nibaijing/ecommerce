import { db } from './db';
import { products, orders, orderItems } from './schema';
import { v4 as uuidv4 } from 'uuid';

const sampleProducts = [
  {
    name: '无线降噪耳机',
    slug: 'wireless-nc-headphones',
    description: '沉浸式音频体验，40小时续航，智能降噪',
    price: 1299,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: '智能手表 Pro',
    slug: 'smartwatch-pro',
    description: '健康监测、运动追踪、防水设计',
    price: 2499,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: '机械键盘 RGB',
    slug: 'mechanical-keyboard-rgb',
    description: '青轴手感，自定义 RGB 灯效',
    price: 599,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: '4K 显示器 27寸',
    slug: '4k-monitor-27',
    description: '4K 分辨率，144Hz 刷新率，IPS 面板',
    price: 1899,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export async function seed() {
  console.log('Seeding database...');

  // 插入示例商品
  for (const product of sampleProducts) {
    db.insert(products).values(product);
  }

  console.log('Seeding completed!');
}

seed().catch(console.error);
