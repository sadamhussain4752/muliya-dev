import mongoose from "mongoose";

/**
 * Field names deliberately mirror what the Muliya admin panel's Orders page
 * reads (paymentStatus doubles as the order status there, `delivery` is the
 * payment type, razorpay_payment_id is shown as the payment reference), so
 * storefront orders appear in the admin panel without a translation layer.
 */
const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    productName: { type: String, required: true },
    image: String,
    metal: String,
    weight: String,
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const shippingAddressSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: "India" },
  },
  { _id: false }
);

export const ORDER_STATUSES = [
  "Pending",
  "Order Placed",
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Completed",
  "Canceled",
  "Failed",
  "Refunded",
  "Returned",
  "On Hold",
] as const;

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },

    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    /**
     * Denormalised so the admin panel can show who ordered without populating
     * the user ref — its Orders page falls back to "Guest customer" when these
     * top-level fields are missing.
     */
    firstName: String,
    lastName: String,
    email: String,
    phone: String,

    items: { type: [orderItemSchema], required: true },
    shippingAddress: { type: shippingAddressSchema, required: true },

    subtotal: { type: Number, required: true, min: 0 },
    shippingFee: { type: Number, default: 0, min: 0 },

    /** Coupon applied at checkout, if any. Recalculated server-side on create. */
    couponCode: String,
    couponDescription: String,
    discount: { type: Number, default: 0, min: 0 },

    totalAmount: { type: Number, required: true, min: 0 },

    /** "Cash" (COD) or "Card" (Razorpay) — matches the admin panel's Delivery column. */
    delivery: { type: String, enum: ["Cash", "Card"], default: "Cash" },

    /** Doubles as the order status, as the admin panel expects. */
    paymentStatus: { type: String, enum: ORDER_STATUSES, default: "Pending", index: true },

    /** Payment-gateway state, kept separate from the order lifecycle. */
    paid: { type: Boolean, default: false },

    razorpay_order_id: String,
    razorpay_payment_id: String,
    razorpay_signature: String,

    orderDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

/**
 * Mongoose caches compiled models on the global mongoose instance, and Next's
 * dev server hot-reloads this module without clearing that cache. The result is
 * that fields added to the schema are silently DROPPED on write, because the
 * cached model still enforces the old shape — that is how `couponCode` and
 * `discount` went missing from orders that genuinely had a coupon applied.
 *
 * Recompiling in development keeps the model honest across edits. Production
 * compiles once per process, so this is a no-op there.
 */
if (process.env.NODE_ENV !== "production" && mongoose.models.Order) {
  mongoose.deleteModel("Order");
}

export const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
