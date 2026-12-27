"use client";

import React from "react";
import { Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { BillingPlan, CartItem } from "@/types/platform";

/** Add button that reflects what is already in the cart. */
export function CartButton({
  kind,
  slugOrId,
  billing = "monthly",
  label,
  className,
  style,
}: {
  kind: CartItem["kind"];
  slugOrId: string;
  billing?: BillingPlan;
  label: React.ReactNode;
  className: string;
  style?: React.CSSProperties;
}) {
  const { items, addItem, setIsOpen } = useCart();
  const inCart = items.find((i) => i.kind === kind && i.slugOrId === slugOrId);
  const added = inCart?.billing === billing;

  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() => (added ? setIsOpen(true) : addItem(kind, slugOrId, billing))}
    >
      {added ? (
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-4 w-4" /> Added · View cart
        </span>
      ) : inCart ? (
        "Switch to this plan"
      ) : (
        label
      )}
    </button>
  );
}
