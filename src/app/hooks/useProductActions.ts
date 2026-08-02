"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCart, type CartItem } from "@/app/context/CartContext";
import { useAuth } from "@/app/context/AuthContext";

export type PurchasableProduct = Omit<CartItem, "quantity">;

/**
 * The two commerce actions every product surface needs.
 *
 * `buyNow` adds the item and goes straight to checkout — no artificial delay.
 * (The per-page versions used a 1s setTimeout, which just made the site feel
 * slow.) If the shopper isn't signed in it routes them through login and
 * returns them to checkout afterwards, so the click is never lost.
 */
export function useProductActions() {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [isBuyingNow, setIsBuyingNow] = useState(false);

  const add = useCallback(
    (product: PurchasableProduct, quantity = 1) => {
      addToCart(product, quantity);
      toast.success(`${product.name} added to your bag`);
    },
    [addToCart]
  );

  const buyNow = useCallback(
    (product: PurchasableProduct, quantity = 1) => {
      setIsBuyingNow(true);
      addToCart(product, quantity);

      router.push(isAuthenticated ? "/checkout" : "/login?redirect=/checkout");
    },
    [addToCart, isAuthenticated, router]
  );

  return { addToCart: add, buyNow, isBuyingNow };
}
