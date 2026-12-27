"use client";

import React, { useState } from "react";
import { PRODUCT_CATALOG } from "@/config/catalog";
import { BUNDLES, INSTALL_PRICE, PLAN_LABELS, planPrice, priceFor } from "@/config/pricing";
import { CartButton } from "@/components/site/CartButton";
import { PageHero } from "@/components/site/PageHero";
import { formatCurrency } from "@/lib/format";
import type { BillingPlan } from "@/types/platform";

const SUFFIX: Record<BillingPlan, string> = { monthly: "/month", annual: "/year", lifetime: " once" };

const button =
  "cursor-pointer rounded-lg bg-[var(--ray-primary)] px-4 py-2 text-xs font-semibold text-[var(--ray-on-primary)]";

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingPlan>("monthly");

  return (
    <div>
      <PageHero
        eyebrow="Pricing (USD)"
        title="Simple plans for each tool"
        description={`Subscribe monthly or yearly, or buy a one-time license.`}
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

        <section className="grid gap-4 rounded-2xl border border-[var(--ray-border)] bg-white p-6 md:grid-cols-3">
          <div>
            <h2 className="font-display text-lg">Every plan includes</h2>
            <p className="mt-1 text-sm text-[var(--ray-text-muted)]">The tool set up with your prices, colors and lead email, plus the code to add it to your website.</p>
          </div>
          <div>
            <h2 className="font-display text-lg">Add it yourself: free</h2>
            <p className="mt-1 text-sm text-[var(--ray-text-muted)]">Copy the code and paste it into a page. Suits you if you or your web person can edit the site.</p>
          </div>
          <div>
            <h2 className="font-display text-lg">We install it: {formatCurrency(INSTALL_PRICE)} once</h2>
            <p className="mt-1 text-sm text-[var(--ray-text-muted)]">We add it to your website and check it on phone and desktop. Tick the option in your cart.</p>
          </div>
        </section>

        <p className="rounded-2xl bg-[var(--ray-surface)] p-5 text-sm leading-7">
          <b>Payment in advance.</b> Order, pay the invoice we email you, and we switch your tool on. Renew before the paid period ends; after a short grace period an unpaid tool switches off until payment is confirmed. See our{" "}
          <a href="/terms" className="underline">Terms</a> and <a href="/refund-policy" className="underline">Refund Policy</a>.
        </p>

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
                  <CartButton kind="bundle" slugOrId={bundle.id} billing={billing} className={button} label="Choose" />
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
                  <CartButton kind="product" slugOrId={p.slug} billing={billing} className={button} label="Add to cart" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
