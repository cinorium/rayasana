"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/types/platform";
import { calculateBundlePrice, PRICING_TIERS } from "@/config/pricing";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "id" | "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  updateItemOptions: (
    id: string,
    opts: { customizationTierId?: string; maintenanceTierId?: string | null }
  ) => void;
  clearCart: () => void;
  summary: {
    totalUnits: number;
    oneTimeSubtotal: number;
    multiItemDiscountRate: number;
    multiItemDiscountAmount: number;
    estimatedOneTimeTotal: number;
    estimatedMonthlyTotal: number;
  };
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "rayasana_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = (incoming: Omit<CartItem, "id" | "quantity">) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.slugOrId === incoming.slugOrId &&
          i.customizationTierId === incoming.customizationTierId
      );
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          ...incoming,
          id: `${incoming.slugOrId}-${Date.now()}`,
          quantity: 1,
        },
      ];
    });
    setIsOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: Math.min(20, qty) } : i))
    );
  };

  const updateItemOptions = (
    id: string,
    opts: { customizationTierId?: string; maintenanceTierId?: string | null }
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const custTier = opts.customizationTierId
          ? PRICING_TIERS.find((t) => t.id === opts.customizationTierId)
          : undefined;
        const maintTier =
          opts.maintenanceTierId === null
            ? null
            : opts.maintenanceTierId
              ? PRICING_TIERS.find((t) => t.id === opts.maintenanceTierId)
              : undefined;

        return {
          ...item,
          customizationTierId: custTier ? custTier.id : item.customizationTierId,
          customizationPrice: custTier
            ? custTier.numericStartingPrice
            : item.customizationPrice,
          maintenanceTierId:
            maintTier === null
              ? null
              : maintTier
                ? maintTier.id
                : item.maintenanceTierId,
          maintenanceMonthlyPrice:
            maintTier === null
              ? 0
              : maintTier
                ? maintTier.numericStartingPrice
                : item.maintenanceMonthlyPrice,
        };
      })
    );
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
    const individualProductUnits = items
      .filter((i) => i.kind === "product")
      .reduce((acc, i) => acc + i.quantity, 0);

    const individualLicenseBase = items
      .filter((i) => i.kind === "product")
      .reduce((acc, i) => acc + i.baseOneTimePrice * i.quantity, 0);

    // Multi-product discount applies only to individual unbundled products so bundles aren't double-discounted
    const { discountRate, discountAmount } = calculateBundlePrice(
      individualLicenseBase,
      individualProductUnits
    );

    const oneTimeSubtotal = items.reduce(
      (acc, i) => acc + (i.baseOneTimePrice + i.customizationPrice) * i.quantity,
      0
    );

    const estimatedOneTimeTotal = Math.max(0, oneTimeSubtotal - discountAmount);
    const estimatedMonthlyTotal = items.reduce(
      (acc, i) => acc + i.maintenanceMonthlyPrice * i.quantity,
      0
    );

    return {
      totalUnits,
      oneTimeSubtotal,
      multiItemDiscountRate: discountRate,
      multiItemDiscountAmount: discountAmount,
      estimatedOneTimeTotal,
      estimatedMonthlyTotal,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        removeItem,
        updateQuantity,
        updateItemOptions,
        clearCart,
        summary,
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
