import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Order } from "@/lib/models/Order";
import { getAuthUser } from "@/lib/auth";

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

/**
 * Creates the Razorpay order server-side and returns its real id.
 *
 * The previous checkout invented `order_id: "order_" + Date.now()`, which is
 * not a Razorpay order at all — so nothing could be verified afterwards. A
 * genuine order id is what makes the signature check on the way back possible.
 */
export async function POST(req: NextRequest) {
  const auth = getAuthUser(req);
  if (!auth) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Online payment is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET, or pay by cash on delivery.",
      },
      { status: 503 }
    );
  }

  const { orderId } = await req.json();
  if (!mongoose.isValidObjectId(orderId)) {
    return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
  }

  await connectDB();

  const order = await Order.findOne({ _id: orderId, user: auth.id });
  if (!order) {
    return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
  }
  if (order.paid) {
    return NextResponse.json({ success: false, error: "This order is already paid" }, { status: 409 });
  }

  // Amount comes from the stored order, which was priced from the database.
  const amountInPaise = Math.round(order.totalAmount * 100);

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString("base64")}`,
    },
    body: JSON.stringify({
      amount: amountInPaise,
      currency: "INR",
      receipt: order.orderNumber,
      notes: { orderId: String(order._id), orderNumber: order.orderNumber },
    }),
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message = payload?.error?.description || "Could not start the payment";
    return NextResponse.json({ success: false, error: message }, { status: 502 });
  }

  order.razorpay_order_id = payload.id;
  await order.save();

  return NextResponse.json({
    success: true,
    keyId: RAZORPAY_KEY_ID, // publishable half of the key pair
    razorpayOrderId: payload.id,
    amount: payload.amount,
    currency: payload.currency,
    orderNumber: order.orderNumber,
  });
}
