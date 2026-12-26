"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { BillingPlan, CartItem } from "@/types/platform";
import { parseCartItems, quoteCart, type Quote } from "@/config/pricing";

interface CartContextValue {
  items: CartItem[];
  quote: Quote;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (kind: CartItem["kind"], slugOrId: string, billing?: BillingPlan) => void;
  updateItem: (id: string, changes: Partial<Pick<CartItem, "billing" | "install">>) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "rayasana_cart_v2";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setItems(parseCartItems(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]")));
    } catch {
      // Storage can be unavailable in restricted iframes.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors.
    }
  }, [items, loaded]);

  const quote = useMemo(() => quoteCart(items), [items]);

  const addItem = (kind: CartItem["kind"], slugOrId: string, billing: BillingPlan = "monthly") => {
    const id = `${kind}:${slugOrId}`;
    setItems((prev) =>
      prev.some((i) => i.id === id) ? prev : [...prev, { id, kind, slugOrId, billing, install: false }]
    );
    setIsOpen(true);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        quote,
        isOpen,
        setIsOpen,
        addItem,
        updateItem: (id, changes) =>
          setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...changes } : i))),
        removeItem: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
        clearCart: () => setItems([]),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
