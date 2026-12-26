"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import type { ProductCatalogItem } from "@/types/platform";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/format";

export function AddProductToCartButton({ product }: { product: ProductCatalogItem }) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem("product", product.slug)}
      className="inline-flex shrink-0 cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
      style={{
        backgroundColor: "var(--ray-accent)",
        color: "var(--ray-on-accent)",
        borderRadius: "var(--ray-radius-btn)",
      }}
    >
      <ShoppingBag className="h-4 w-4" />
      <span>Subscribe from {formatCurrency(product.monthlyPrice)}/mo</span>
    </button>
  );
}
