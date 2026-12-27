"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import type { ProductCatalogItem } from "@/types/platform";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/format";
import { CartButton } from "./CartButton";

export function AddProductToCartButton({ product }: { product: ProductCatalogItem }) {
  const { items } = useCart();
  // Keep whatever plan was already chosen for this tool.
  const chosen = items.find((i) => i.kind === "product" && i.slugOrId === product.slug)?.billing;

  return (
    <CartButton
      kind="product"
      slugOrId={product.slug}
      billing={chosen}
      className="inline-flex shrink-0 cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
      style={{
        backgroundColor: "var(--ray-accent)",
        color: "var(--ray-on-accent)",
        borderRadius: "var(--ray-radius-btn)",
      }}
      label={
        <>
          <ShoppingBag className="h-4 w-4" />
          <span>Subscribe from {formatCurrency(product.monthlyPrice)}/mo</span>
        </>
      }
    />
  );
}
