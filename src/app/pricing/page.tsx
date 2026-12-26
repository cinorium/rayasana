"use client";

import React, { useState } from "react";
import { PRODUCT_CATALOG } from "@/config/catalog";
import { BUNDLES, INSTALL_PRICE, PLAN_LABELS, planPrice, priceFor } from "@/config/pricing";
import { useCart } from "@/context/CartContext";
import { PageHero } from "@/components/site/PageHero";
import { formatCurrency } from "@/lib/format";
import type { BillingPlan } from "@/types/platform";

const SUFFIX: Record<BillingPlan, string> = { monthly: "/month", annual: "/year", lifetime: " once" };

const button =
  "cursor-pointer rounded-lg bg-[var(--ray-primary)] px-4 py-2 text-xs font-semibold text-[var(--ray-on-primary)]";

export default function PricingPage() {
  const { addItem } = useCart();
  const [billing, setBilling] = useState<BillingPlan>("monthly");

  return (
    <div>
      <PageHero
        eyebrow="Pricing (USD)"
        title="Simple plans for each tool"
        description={`Subscribe monthly or yearly, or buy a one-time license. Optional installation on your website is ${formatCurrency(INSTALL_PRICE)}.`}
      />
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Billing plan">
          {(Object.keys(PLAN_LABELS) as BillingPlan[]).map((plan) => (
            <button
              key={plan}
              type="button"
              aria-pressed={billing === plan}
              onClick={() => setBilling(plan)}
              className={`cursor-pointer rounded-full border border-[var(--ray-primary)] px-4 py-2 text-sm font-semibold ${billing === plan ? "bg-[var(--ray-primary)] text-white" : "bg-white"}`}
            >
              {PLAN_LABELS[plan]}
            </button>
          ))}
        </div>

        <section className="space-y-5">
          <h2 className="font-display text-2xl">Bundles</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {BUNDLES.map((bundle) => (
              <div key={bundle.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--ray-border)] bg-[var(--ray-surface)] p-6">
                <div>
                  <h3 className="font-display text-xl">{bundle.title}</h3>
                  <p className="mt-2 text-sm text-[var(--ray-text-muted)]">{bundle.description}</p>
                  <p className="mt-2 text-xs font-bold">Save {Math.round(bundle.discountRate * 100)}% across {bundle.slugs.length} tools</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">{formatCurrency(priceFor("bundle", bundle.id, billing)?.price ?? 0)}<span className="text-xs font-normal">{SUFFIX[billing]}</span></span>
                  <button type="button" className={button} onClick={() => addItem("bundle", bundle.id, billing)}>Choose</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-2xl">Single tools</h2>
          <p className="text-sm text-[var(--ray-text-muted)]">Two tools save 5%, three or more save 10%.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATALOG.map((p) => (
              <div key={p.slug} className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--ray-border)] bg-white p-5">
                <div>
                  <p className="text-xs font-semibold opacity-70">{p.industryLabel}</p>
                  <h3 className="mt-1 font-display text-lg">{p.title}</h3>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--ray-border)] pt-3">
                  <span className="font-bold">{formatCurrency(planPrice(p.monthlyPrice, p.baseLicensePrice, billing))}<span className="text-xs font-normal">{SUFFIX[billing]}</span></span>
                  <button type="button" className={button} onClick={() => addItem("product", p.slug, billing)}>Add to cart</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
