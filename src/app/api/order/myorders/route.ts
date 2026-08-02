import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Order } from "@/lib/models/Order";
import { getAuthUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = getAuthUser(req);
  if (!auth) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  await connectDB();

  // Scoped to the signed-in user — the id comes from the verified token, never
  // from a query parameter.
  const orders = await Order.find({ user: auth.id })
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();

  return NextResponse.json({
    success: true,
    orders: orders.map((order) => ({
      id: String(order._id),
      orderNumber: order.orderNumber,
      items: order.items,
      totalAmount: order.totalAmount,
      delivery: order.delivery,
      paymentStatus: order.paymentStatus,
      paid: order.paid,
      orderDate: order.orderDate,
    })),
  });
}
