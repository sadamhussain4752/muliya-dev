import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import { CartPricingError, priceCart } from "@/lib/orders";
import { CouponError, applyCoupon } from "@/lib/coupons";

/**
 * Previews what a coupon is worth against the shopper's current bag.
 *
 * This is only for showing the discount at checkout — the authoritative
 * calculation happens again in /api/order/create, so a tampered response here
 * can't change what is actually charged.
 */
export async function POST(req: NextRequest) {
  const auth = getAuthUser(req);
  if (!auth) {
    return NextResponse.json({ success: false, error: "Please sign in to use a coupon" }, { status: 401 });
  }

  await connectDB();

  const body = await req.json();

  let priced;
  try {
    priced = await priceCart(body?.items);
  } catch (err) {
    if (err instanceof CartPricingError) {
      return NextResponse.json({ success: false, error: err.message }, { status: 400 });
    }
    throw err;
  }

  try {
    const applied = await applyCoupon(body?.code, priced.subtotal);

    return NextResponse.json({
      success: true,
      coupon: applied,
      subtotal: priced.subtotal,
      total: Math.max(0, priced.totalAmount - applied.discount),
    });
  } catch (err) {
    if (err instanceof CouponError) {
      return NextResponse.json({ success: false, error: err.message }, { status: 400 });
    }
    throw err;
  }
}
