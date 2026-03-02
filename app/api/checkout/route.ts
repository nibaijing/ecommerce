import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { orders, orderItems } from '@/lib/schema';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20',
});

export async function POST(request: Request) {
  try {
    const { email, items } = await request.json();

    // 创建订单
    const order = await db.insert(orders).values({
      email,
      total: items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0),
      status: 'pending',
      createdAt: new Date(),
    }).returning();

    const orderId = order[0].id;

    // 创建订单项
    for (const item of items) {
      await db.insert(orderItems).values({
        orderId,
        productId: item.id,
        quantity: item.quantity,
        price: item.price,
      });
    }

    // 创建 Stripe Payment Intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: items.reduce((sum: number, item: any) => sum + item.price * item.quantity * 100, 0),
      currency: 'usd',
      metadata: { orderId },
    });

    return NextResponse.json({
      orderId,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
