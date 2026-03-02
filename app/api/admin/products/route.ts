import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { products } from '@/lib/schema';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, slug, description, price, stock, image } = body;

    const newProduct = await db.insert(products).values({
      name,
      slug,
      description,
      price: Number(price),
      stock: Number(stock),
      image,
      createdAt: new Date(),
      updatedAt: new Date(),
    }).returning();

    return NextResponse.json(newProduct[0], { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
