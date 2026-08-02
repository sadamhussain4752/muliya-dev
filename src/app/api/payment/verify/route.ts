import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Order } from "@/lib/models/Order";
import { getAuthUser } from "@/lib/auth";
import { redeemCoupon } from "@/lib/coupons";

const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

/**
 * Confirms a payment by checking Razorpay's HMAC signature.
 *
 * This is the security boundary. The browser's success callback is not
 * evidence of payment — anyone can call it. An order is only marked paid when
 * the signature computed here from (razorpay_order_id | razorpay_payment_id)
 * with our secret matches the one the gateway returned.
 */
export async function POST(req: NextRequest) {
  const auth = getAuthUser(req);
  if (!auth) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  if (!RAZORPAY_KEY_SECRET) {
    return NextResponse.json(
      { success: false, error: "Online payment is not configured" },
      { status: 503 }
    );
  }

  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

  if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json(
      { success: false, error: "Incomplete payment confirmation" },
      { status: 400 }
    );
  }

  if (!mongoose.isValidObjectId(orderId)) {
    return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
  }

  await connectDB();

  const order = await Order.findOne({ _id: orderId, user: auth.id });
  if (!order) {
    return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
  }

  // The order id must be the one we created for this order, so a signature
  // from some other (real) payment can't be replayed against it.
  if (order.razorpay_order_id !== razorpay_order_id) {
    return NextResponse.json(
      { success: false, error: "Payment does not match this order" },
      { status: 400 }
    );
  }

  if (order.paid) {
    return NextResponse.json({ success: true, alreadyPaid: true, orderNumber: order.orderNumber });
  }

  const expected = crypto
    .createHmac("sha256", RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const provided = String(razorpay_signature);

  // Constant-time compare; timingSafeEqual throws on length mismatch.
  const signatureValid =
    expected.length === provided.length &&
    crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(provided));

  if (!signatureValid) {
    order.paymentStatus = "Failed";
    await order.save();

    return NextResponse.json(
      { success: false, error: "Payment could not be verified" },
      { status: 400 }
    );
  }

  order.paid = true;
  order.paymentStatus = "Confirmed";
  order.razorpay_payment_id = razorpay_payment_id;
  order.razorpay_signature = provided;
  await order.save();

  // Card orders count their coupon redemption here, once payment is confirmed,
  // so an abandoned checkout doesn't consume a use. The `order.paid` guard
  // above means a replayed verify can't double-count.
  if (order.couponCode) {
    await redeemCoupon(order.couponCode);
  }

  return NextResponse.json({
    success: true,
    orderNumber: order.orderNumber,
    orderId: String(order._id),
  });
}
