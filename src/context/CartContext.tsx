"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { BillingPlan, CartItem } from "@/types/platform";
import { parseCartItems, priceFor, quoteCart, type Quote } from "@/config/pricing";

export interface CartNotice {
  key: number;
  title: string;
  message: "Added to your cart" | "Plan updated";
}

interface CartContextValue {
  notice: CartNotice | null;
  dismissNotice: () => void;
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
  const [notice, setNotice] = useState<CartNotice | null>(null);
  const dismissNotice = useCallback(() => setNotice(null), []);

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
    const found = priceFor(kind, slugOrId, billing);
    if (!found) return;
    const exists = items.some((i) => i.id === id);
    setItems((prev) =>
      prev.some((i) => i.id === id)
        ? prev.map((i) => (i.id === id ? { ...i, billing } : i))
        : [...prev, { id, kind, slugOrId, billing, install: false }]
    );
    setNotice({ key: Date.now(), title: found.title, message: exists ? "Plan updated" : "Added to your cart" });
  };

  return (
    <CartContext.Provider
      value={{
        notice,
        dismissNotice,
        items,
        quote,
        isOpen,
        setIsOpen: (open) => {
          if (open) setNotice(null);
          setIsOpen(open);
        },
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
