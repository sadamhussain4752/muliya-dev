import mongoose from "mongoose";
import { Product } from "@/lib/models/Product";

export interface IncomingCartItem {
  productId: string;
  quantity: number;
}

export interface PricedItem {
  productId: string;
  productName: string;
  image?: string;
  metal?: string;
  weight?: string;
  quantity: number;
  price: number;
}

export interface PricedCart {
  items: PricedItem[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
}

export class CartPricingError extends Error {}

const MAX_QUANTITY = 99;

function toNumber(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Re-prices the cart from the database.
 *
 * The client sends only product ids and quantities — prices are never trusted
 * from the browser, or a customer could edit the request and pay ₹1 for a
 * ₹5,00,000 piece.
 */
export async function priceCart(rawItems: unknown): Promise<PricedCart> {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new CartPricingError("Your bag is empty");
  }

  // Collapse duplicate lines for the same product.
  const quantities = new Map<string, number>();

  for (const entry of rawItems) {
    const productId = String((entry as IncomingCartItem)?.productId ?? "").trim();
    const quantity = Math.floor(toNumber((entry as IncomingCartItem)?.quantity));

    if (!productId) throw new CartPricingError("An item in your bag is missing its product");
    if (quantity < 1) throw new CartPricingError("An item in your bag has an invalid quantity");

    quantities.set(productId, Math.min((quantities.get(productId) ?? 0) + quantity, MAX_QUANTITY));
  }

  const ids = [...quantities.keys()];

  // Anything that isn't a real product id (e.g. a legacy static catalogue slug
  // like "ring-002") would make Mongoose throw a CastError and 500. Reject it
  // here with a message the shopper can act on instead.
  const malformed = ids.filter((id) => !mongoose.isValidObjectId(id));
  if (malformed.length > 0) {
    throw new CartPricingError(
      "Some items in your bag can't be ordered online. Please remove them and try again."
    );
  }

  const products = await Product.find({ _id: { $in: ids } });

  if (products.length !== ids.length) {
    const found = new Set(products.map((p) => String(p._id)));
    const missing = ids.filter((id) => !found.has(id));
    throw new CartPricingError(
      `${missing.length} item${missing.length === 1 ? "" : "s"} in your bag ${
        missing.length === 1 ? "is" : "are"
      } no longer available. Please remove ${missing.length === 1 ? "it" : "them"} and try again.`
    );
  }

  const items: PricedItem[] = products.map((product) => {
    const id = String(product._id);
    const quantity = quantities.get(id) ?? 1;

    // Must match what the storefront displays, or customers get charged a
    // different amount than they agreed to. `mapDbProduct` in src/lib/catalog.ts
    // uses `amount` as the selling price and treats `offeramount` as a
    // strike-through "was" price only when it is higher, so mirror that exactly.
    //
    // NOTE: the admin panel labels `offeramount` the *selling* price, which is
    // the opposite convention. Whichever is correct, the two must agree —
    // change this and mapDbProduct together, never one alone.
    const price = toNumber(product.amount);

    if (price <= 0) {
      throw new CartPricingError(`"${product.name ?? "An item"}" is not available for online purchase`);
    }

    return {
      productId: id,
      productName: product.name ?? "Product",
      image: Array.isArray(product.images) ? product.images[0] : undefined,
      metal: product.color,
      weight: product.weight,
      quantity,
      price,
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = 0; // Free shipping, matching what checkout shows.

  return {
    items,
    subtotal,
    shippingFee,
    totalAmount: subtotal + shippingFee,
  };
}

/** Human-friendly, reasonably collision-proof order reference. */
export function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MUL-${stamp}-${random}`;
}
