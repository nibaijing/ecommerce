import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cart = cookies().get('cart')?.value;
    const items = cart ? JSON.parse(cart) : [];
    return NextResponse.json(items);
  } catch (error) {
    console.error('Error fetching cart:', error);
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const items = await request.json();
    cookies().set('cart', JSON.stringify(items), { maxAge: 60 * 60 * 24 * 7 });
    return NextResponse.json(items);
  } catch (error) {
    console.error('Error updating cart:', error);
    return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 });
  }
}
