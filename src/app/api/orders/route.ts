import { NextRequest, NextResponse } from "next/server";

interface Order {
  id: string;
  items: { productId: string; name: string; qty: number; price: number }[];
  address: { name: string; phone: string; address: string; city: string; pincode: string };
  paymentMethod: string;
  total: number;
  status: string;
  createdAt: string;
}

// In-memory store (in production, use a database)
const orders: Order[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const order: Order = {
      id: `B9-${Date.now().toString().slice(-6)}`,
      items: body.items,
      address: body.address,
      paymentMethod: body.paymentMethod,
      total: body.total,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    orders.push(order);
    return NextResponse.json({ success: true, orderId: order.id, order }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, message: "Order failed" }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get("id");
  if (orderId) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return NextResponse.json({ success: false, message: "Order not found" }, { status: 404 });
    return NextResponse.json({ success: true, order });
  }
  return NextResponse.json({ success: true, orders });
}
