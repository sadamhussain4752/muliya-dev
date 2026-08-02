"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  collection: string;
  collectionSlug: string;
  metal?: string;
  weight?: string;
  quantity: number;
}

interface AddToCartOptions {
  /**
   * Show a toast from the cart itself. Off by default because nearly every
   * product page already shows its own message — turning it on here as well
   * produced two toasts per click.
   */
  notify?: boolean;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (
    item: Omit<CartItem, "quantity">,
    quantity?: number,
    options?: AddToCartOptions
  ) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: (options?: { silent?: boolean }) => void;
  totalItems: number;
  totalPrice: number;
  /** False until the stored cart has been read, so the badge doesn't flash 0. */
  isHydrated: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "muliya_cart";
const MAX_QUANTITY = 99;

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Drop anything malformed rather than letting it crash the cart page.
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.price === "number" &&
        Number.isFinite(item.price) &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  // Start empty so server and first client render match, then hydrate.
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const hasHydrated = useRef(false);

  useEffect(() => {
    setItems(readStoredCart());
    hasHydrated.current = true;
    setIsHydrated(true);
  }, []);

  // Persist on every change — but not before hydration, or we'd immediately
  // overwrite the stored cart with the empty initial state.
  useEffect(() => {
    if (!hasHydrated.current) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage full or blocked (private mode) — the cart still works in memory.
    }
  }, [items]);

  // Keep multiple tabs in sync.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) setItems(readStoredCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1, options?: AddToCartOptions) => {
      const amount = Math.max(1, Math.floor(quantity));

      setItems((current) => {
        const existing = current.find((i) => i.id === item.id);

        if (existing) {
          const nextQuantity = Math.min(existing.quantity + amount, MAX_QUANTITY);
          if (options?.notify) toast.success(`${item.name} — quantity updated to ${nextQuantity}`);
          return current.map((i) => (i.id === item.id ? { ...i, quantity: nextQuantity } : i));
        }

        if (options?.notify) toast.success(`${item.name} added to your bag`);
        return [...current, { ...item, quantity: Math.min(amount, MAX_QUANTITY) }];
      });
    },
    []
  );

  const removeFromCart = useCallback((id: string) => {
    setItems((current) => {
      const item = current.find((i) => i.id === id);
      if (item) toast.info(`${item.name} removed`);
      return current.filter((i) => i.id !== id);
    });
  }, []);

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity < 1) {
        removeFromCart(id);
        return;
      }

      const clamped = Math.min(Math.floor(quantity), MAX_QUANTITY);
      setItems((current) => current.map((i) => (i.id === id ? { ...i, quantity: clamped } : i)));
    },
    [removeFromCart]
  );

  const clearCart = useCallback((options?: { silent?: boolean }) => {
    setItems([]);
    if (!options?.silent) toast.info("Bag cleared");
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isHydrated,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
