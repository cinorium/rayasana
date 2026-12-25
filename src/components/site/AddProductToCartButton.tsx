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
      onClick={() =>
        addItem({
          kind: "product",
          slugOrId: product.slug,
          title: product.title,
          categoryLabel: product.industryLabel,
          baseOneTimePrice: product.baseLicensePrice,
          customizationTierId: "standard-setup",
          customizationPrice: 499,
          maintenanceTierId: null,
          maintenanceMonthlyPrice: 0,
        })
      }
      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold shrink-0 cursor-pointer hover:opacity-90 transition"
      style={{
        backgroundColor: "var(--ray-accent)",
        color: "var(--ray-on-accent)",
        borderRadius: "var(--ray-radius-btn)",
      }}
    >
      <ShoppingBag className="w-4 h-4" />
      <span>License Tool ({formatCurrency(product.baseLicensePrice)})</span>
    </button>
  );
}
