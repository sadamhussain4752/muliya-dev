import { Coupon } from "@/lib/models/Coupon";

export class CouponError extends Error {}

export interface AppliedCoupon {
  code: string;
  description: string;
  /** Rupees taken off the subtotal. Never exceeds the subtotal. */
  discount: number;
}

function toNumber(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

/** Escapes a user-supplied code for safe use inside a regex. */
function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function codeMatcher(code: string) {
  return { code: { $regex: `^${escapeRegex(code)}$`, $options: "i" } };
}

/**
 * Resolves a coupon code and works out what it's worth against a subtotal.
 *
 * `maxlimit` is the number of times the coupon may be redeemed (the admin panel
 * labels it "Max Limit (usage count)" and lists it beside `timesUsed`). It is
 * NOT a cap on the discount amount — treating it as one turned a 95% coupon
 * into a flat ₹100 off.
 *
 * Always call this on the server when creating an order — the browser tells us
 * which code was typed, never how much it is worth.
 */
export async function applyCoupon(rawCode: unknown, subtotal: number): Promise<AppliedCoupon> {
  const code = String(rawCode ?? "").trim().toUpperCase();

  if (!code) {
    throw new CouponError("Enter a coupon code");
  }

  // Codes are stored uppercase by the admin panel, but match case-insensitively
  // so shoppers can type however they like.
  const coupon = await Coupon.findOne(codeMatcher(code)).lean();

  if (!coupon) {
    throw new CouponError("That coupon code isn't valid");
  }

  if (coupon.isActive === false) {
    throw new CouponError("That coupon is no longer active");
  }

  const maxlimit = toNumber(coupon.maxlimit);
  const timesUsed = toNumber(coupon.timesUsed);

  // maxlimit of 0 / missing means unlimited.
  if (maxlimit > 0 && timesUsed >= maxlimit) {
    throw new CouponError("That coupon has reached its usage limit");
  }

  // Older documents predate `coupon_type`; percentage is what the admin form
  // defaults to, so treat a missing value the same way.
  const type = String(coupon.coupon_type ?? "percentage").toLowerCase();
  const value = toNumber(coupon.discount);

  if (value <= 0) {
    throw new CouponError("That coupon isn't set up correctly. Please try another.");
  }

  let discount: number;

  if (type === "amount") {
    discount = value;
  } else if (type === "percentage") {
    if (value > 100) {
      throw new CouponError("That coupon isn't set up correctly. Please try another.");
    }
    discount = (subtotal * value) / 100;
  } else {
    // "bogo" needs per-line logic this storefront doesn't model. Rejecting is
    // safer than silently applying the wrong discount.
    throw new CouponError("That coupon can't be redeemed online. Please contact the store.");
  }

  // Never discount below a zero total.
  discount = Math.min(Math.round(discount), subtotal);

  if (discount <= 0) {
    throw new CouponError("That coupon doesn't apply to the items in your bag");
  }

  return {
    code: String(coupon.code ?? code).toUpperCase(),
    description: String(coupon.description ?? ""),
    discount,
  };
}

/**
 * Records one redemption, refusing to go past `maxlimit`.
 *
 * The check and the increment happen in a single atomic update so two shoppers
 * checking out at once can't both take the last use.
 *
 * Returns false when the coupon was already exhausted — callers decide whether
 * that should fail the order.
 */
export async function redeemCoupon(rawCode: unknown): Promise<boolean> {
  const code = String(rawCode ?? "").trim().toUpperCase();
  if (!code) return false;

  const result = await Coupon.findOneAndUpdate(
    {
      ...codeMatcher(code),
      $or: [
        { maxlimit: { $exists: false } },
        { maxlimit: null },
        { maxlimit: 0 },
        { $expr: { $lt: [{ $ifNull: ["$timesUsed", 0] }, "$maxlimit"] } },
      ],
    },
    { $inc: { timesUsed: 1 } },
    { new: true }
  );

  return Boolean(result);
}
