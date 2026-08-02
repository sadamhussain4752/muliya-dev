import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Order } from "@/lib/models/Order";
import { getAuthUser } from "@/lib/auth";

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = getAuthUser(req);
  if (!auth) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
  }

  await connectDB();

  // Matching on user as well as id means one customer can't read another's
  // order by guessing the id.
  const order = await Order.findOne({ _id: id, user: auth.id }).lean();

  if (!order) {
    return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    order: {
      id: String(order._id),
      orderNumber: order.orderNumber,
      items: order.items,
      shippingAddress: order.shippingAddress,
      subtotal: order.subtotal,
      shippingFee: order.shippingFee,
      couponCode: order.couponCode,
      discount: order.discount ?? 0,
      totalAmount: order.totalAmount,
      delivery: order.delivery,
      paymentStatus: order.paymentStatus,
      paid: order.paid,
      razorpay_payment_id: order.razorpay_payment_id,
      orderDate: order.orderDate,
    },
  });
}
