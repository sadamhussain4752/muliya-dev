import mongoose from "mongoose";

/**
 * Mirrors the existing `coupons` collection that the admin panel writes to.
 * Nothing here is `required` — these documents are created by the admin API,
 * and this model only ever reads them.
 *
 * Note: live documents do not all carry `coupon_type`, even though the admin
 * form offers it. Treat a missing type as "percentage" (see src/lib/coupons.ts).
 */
const couponSchema = new mongoose.Schema(
  {
    code: { type: String, index: true },
    description: String,
    coupon_type: String, // "percentage" | "amount" | "bogo"
    discount: Number,
    /** How many times the coupon may be redeemed in total (0 / absent = unlimited). */
    maxlimit: Number,
    /** Redemptions so far. Incremented atomically by redeemCoupon(). */
    timesUsed: { type: Number, default: 0 },
    isActive: Boolean,
    isShow_display: Boolean,
    lang: String,
    category_id: String,
    screen_Id: String,
    createdBy: String,
  },
  { collection: "coupons", strict: false }
);

// See the note in Order.ts — dev hot-reload otherwise keeps a stale schema.
if (process.env.NODE_ENV !== "production" && mongoose.models.Coupon) {
  mongoose.deleteModel("Coupon");
}

export const Coupon = mongoose.models.Coupon || mongoose.model("Coupon", couponSchema);
