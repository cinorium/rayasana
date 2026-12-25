"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_TIERS, PRODUCT_BUNDLES } from "@/config/pricing";
import { PRODUCT_CATALOG } from "@/config/catalog";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/format";

export default function PricingPage() {
  const { addItem } = useCart();

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-5 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl space-y-3">
        <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
          <span className="h-[2px] w-7 bg-[var(--ray-highlight)]" />
          Commercial Licensing
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-4xl">
          Pricing, Customization &amp; Bundles
        </h1>
        <p className="text-[15px] leading-7 sm:text-base" style={{ color: "var(--ray-text-muted)" }}>
          Proposed US commercial starting tiers. Select individual product licenses or bundled
          industry suites to build a project quote in your cart.
        </p>
      </header>

      {/* Tiers */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.id}
            className="flex flex-col justify-between gap-4 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)] transition-shadow hover:shadow-[var(--ray-shadow-md)]"
            style={{
              backgroundColor: "var(--ray-surface-card)",
              borderColor: tier.highlighted ? "var(--ray-primary)" : "var(--ray-border)",
              boxShadow: tier.highlighted ? "0 10px 28px rgba(16, 45, 53, 0.10)" : undefined,
            }}
          >
            <div className="space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ray-text-muted)]">
                {tier.billingCycle === "monthly" ? "Recurring" : "One-Time"}
              </span>
              <h2 className="font-display text-lg font-semibold text-[var(--ray-primary)]">{tier.name}</h2>
              <div className="font-display text-2xl font-semibold text-[var(--ray-primary)] tabular-nums">{tier.priceRangeLabel}</div>
              <p className="text-xs leading-5" style={{ color: "var(--ray-text-muted)" }}>
                {tier.description}
              </p>
              <ul className="space-y-2 pt-2 text-xs leading-5 text-[var(--ray-text-muted)]">
                {tier.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--ray-accent)" }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Individual Products */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold">Individual Product Licenses</h2>
          <p className="text-sm" style={{ color: "var(--ray-text-muted)" }}>
            Add two individual tools to automatically receive 5% multi-product license savings, or
            three for 10% savings.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRODUCT_CATALOG.map((p) => (
            <div
              key={p.slug}
              className="p-5 border flex flex-col justify-between gap-4"
              style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)", borderRadius: "var(--ray-radius)" }}
            >
              <div>
                <div className="text-xs font-semibold opacity-70">{p.industryLabel}</div>
                <h3 className="text-lg font-bold mt-1">{p.title}</h3>
                <p className="text-xs mt-1" style={{ color: "var(--ray-text-muted)" }}>{p.tagline}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--ray-border)" }}>
                <span className="font-bold">{formatCurrency(p.baseLicensePrice)}</span>
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      kind: "product",
                      slugOrId: p.slug,
                      title: p.title,
                      categoryLabel: p.industryLabel,
                      baseOneTimePrice: p.baseLicensePrice,
                      customizationTierId: "standard-setup",
                      customizationPrice: 499,
                      maintenanceTierId: null,
                      maintenanceMonthlyPrice: 0,
                    })
                  }
                  className="px-3.5 py-2 text-xs font-semibold cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: "var(--ray-primary)", color: "var(--ray-on-primary)", borderRadius: "var(--ray-radius-btn)" }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Industry Bundles */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold">Industry Bundles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCT_BUNDLES.map((bundle) => (
            <div
              key={bundle.id}
              className="p-6 border flex flex-col justify-between gap-4"
              style={{ backgroundColor: "var(--ray-surface)", borderColor: "var(--ray-border)", borderRadius: "var(--ray-radius)" }}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase">{bundle.industry} Bundle</span>
                  <span
                    className="px-2 py-0.5 text-xs font-bold"
                    style={{ backgroundColor: "var(--ray-highlight)", color: "#102D35", borderRadius: "var(--ray-radius-btn)" }}
                  >
                    {Math.round(bundle.discountRate * 100)}% Off
                  </span>
                </div>
                <h3 className="text-xl font-bold">{bundle.title}</h3>
                <p className="text-xs" style={{ color: "var(--ray-text-muted)" }}>{bundle.description}</p>
                <ul className="text-xs space-y-1 pt-1">
                  {bundle.includedItems.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--ray-border)" }}>
                <div>
                  <span className="text-xs line-through opacity-60 mr-2">{formatCurrency(bundle.basePriceTotal)}</span>
                  <span className="text-xl font-bold">{formatCurrency(bundle.finalPrice)}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      kind: "bundle",
                      slugOrId: bundle.id,
                      title: bundle.title,
                      categoryLabel: `${bundle.industry.toUpperCase()} Bundle`,
                      baseOneTimePrice: bundle.finalPrice,
                      customizationTierId: "professional-customization",
                      customizationPrice: 900,
                      maintenanceTierId: "ongoing-maintenance",
                      maintenanceMonthlyPrice: 49,
                    })
                  }
                  className="px-4 py-2 text-xs font-semibold cursor-pointer"
                  style={{ backgroundColor: "var(--ray-accent)", color: "var(--ray-on-accent)", borderRadius: "var(--ray-radius-btn)" }}
                >
                  Select Bundle
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="text-center pt-4">
        <Link href="/contact" className="text-sm font-semibold underline">
          Need an Advanced Custom Implementation ($1,800–$3,500+)? Request a custom scope →
        </Link>
      </div>
    </div>
  );
}
