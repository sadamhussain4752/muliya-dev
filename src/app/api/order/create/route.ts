import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Order } from "@/lib/models/Order";
import { getAuthUser } from "@/lib/auth";
import { CartPricingError, generateOrderNumber, priceCart } from "@/lib/orders";
import { CouponError, applyCoupon, redeemCoupon, type AppliedCoupon } from "@/lib/coupons";

const REQUIRED_ADDRESS_FIELDS = ["firstName", "email", "phone", "address", "city", "state", "zipCode"] as const;

/**
 * Creates an order from the customer's bag.
 *
 * COD orders are placed immediately. Card orders are created as Pending and
 * only become Confirmed once /api/payment/verify checks the gateway signature.
 */
export async function POST(req: NextRequest) {
  const auth = getAuthUser(req);
  if (!auth) {
    return NextResponse.json(
      { success: false, error: "Please sign in to place an order" },
      { status: 401 }
    );
  }

  await connectDB();

  const body = await req.json();
  const shippingAddress = body?.shippingAddress ?? {};
  const delivery: string = body?.delivery === "Card" ? "Card" : "Cash";

  const missing = REQUIRED_ADDRESS_FIELDS.filter(
    (field) => !String(shippingAddress?.[field] ?? "").trim()
  );
  if (missing.length > 0) {
    return NextResponse.json(
      { success: false, error: `Shipping details incomplete: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  let priced;
  try {
    // Prices come from the database, never from the request body.
    priced = await priceCart(body?.items);
  } catch (err) {
    if (err instanceof CartPricingError) {
      return NextResponse.json({ success: false, error: err.message }, { status: 400 });
    }
    throw err;
  }

  // The client sends only the code. The discount is recalculated here, so a
  // tampered request can't invent its own discount.
  let coupon: AppliedCoupon | null = null;
  if (body?.couponCode) {
    try {
      coupon = await applyCoupon(body.couponCode, priced.subtotal);
    } catch (err) {
      if (err instanceof CouponError) {
        return NextResponse.json({ success: false, error: err.message }, { status: 400 });
      }
      throw err;
    }
  }

  const discount = coupon?.discount ?? 0;
  const totalAmount = Math.max(0, priced.totalAmount - discount);

  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    user: auth.id,
    firstName: String(shippingAddress.firstName ?? "").trim(),
    lastName: String(shippingAddress.lastName ?? "").trim(),
    email: String(shippingAddress.email).trim().toLowerCase(),
    phone: String(shippingAddress.phone).trim(),
    items: priced.items,
    shippingAddress: {
      firstName: shippingAddress.firstName,
      lastName: shippingAddress.lastName,
      email: shippingAddress.email,
      phone: shippingAddress.phone,
      address: shippingAddress.address,
      city: shippingAddress.city,
      state: shippingAddress.state,
      zipCode: shippingAddress.zipCode,
      country: shippingAddress.country || "India",
    },
    subtotal: priced.subtotal,
    shippingFee: priced.shippingFee,
    couponCode: coupon?.code,
    couponDescription: coupon?.description,
    discount,
    totalAmount,
    delivery,
    paymentStatus: delivery === "Cash" ? "Order Placed" : "Pending",
    paid: false,
    orderDate: new Date(),
  });

  // Count the redemption once the order is actually placed. Card orders are
  // still Pending here, so their redemption is recorded in /api/payment/verify
  // instead — otherwise an abandoned payment would burn a use.
  if (coupon && delivery === "Cash") {
    await redeemCoupon(coupon.code);
  }

  return NextResponse.json(
    {
      success: true,
      order: {
        id: String(order._id),
        orderNumber: order.orderNumber,
        subtotal: order.subtotal,
        discount: order.discount,
        couponCode: order.couponCode,
        totalAmount: order.totalAmount,
        delivery: order.delivery,
        paymentStatus: order.paymentStatus,
      },
    },
    { status: 201 }
  );
}
