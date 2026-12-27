import type { BillingPlan, CartItem } from "@/types/platform";
import { PRODUCT_CATALOG, getProductBySlug } from "./catalog";

export const INSTALL_PRICE = 149;
/** Annual plans are billed as this many months. */
export const ANNUAL_MONTHS = 10;

export const PLAN_LABELS: Record<BillingPlan, string> = {
  monthly: "Monthly",
  annual: "Yearly (2 months free)",
  lifetime: "One-time license",
};

export interface Bundle {
  id: string;
  title: string;
  description: string;
  slugs: string[];
  discountRate: number;
}

export const BUNDLES: Bundle[] = [
  {
    id: "home-services-suite",
    title: "Home Services Suite",
    description: "All five contractor estimators for multi-trade companies.",
    slugs: PRODUCT_CATALOG.filter((p) => p.industry === "home-services").map((p) => p.slug),
    discountRate: 0.25,
  },
  {
    id: "lending-suite",
    title: "Lending Suite",
    description: "Payment, affordability and refinance tools for mortgage teams.",
    slugs: ["mortgage-calculator", "home-affordability-calculator", "refinance-calculator"],
    discountRate: 0.15,
  },
  {
    id: "all-access",
    title: "All Access",
    description: "Every Rayasana tool under one plan.",
    slugs: PRODUCT_CATALOG.map((p) => p.slug),
    discountRate: 0.4,
  },
];

export function planPrice(monthly: number, lifetime: number, billing: BillingPlan) {
  if (billing === "monthly") return monthly;
  if (billing === "annual") return monthly * ANNUAL_MONTHS;
  return lifetime;
}

export function priceFor(kind: CartItem["kind"], slugOrId: string, billing: BillingPlan) {
  if (kind === "product") {
    const p = getProductBySlug(slugOrId);
    return p ? { title: p.title, price: planPrice(p.monthlyPrice, p.baseLicensePrice, billing) } : null;
  }
  const bundle = BUNDLES.find((b) => b.id === slugOrId);
  if (!bundle) return null;
  const full = bundle.slugs.reduce((total, slug) => {
    const p = getProductBySlug(slug);
    return total + (p ? planPrice(p.monthlyPrice, p.baseLicensePrice, billing) : 0);
  }, 0);
  return { title: bundle.title, price: Math.round(full * (1 - bundle.discountRate)) };
}

export interface QuoteLine extends CartItem {
  title: string;
  price: number;
}

export interface Quote {
  lines: QuoteLine[];
  discountRate: number;
  monthly: number;
  annual: number;
  /** One-time charges: lifetime licenses and installation. */
  oneTime: number;
}

/** Multi-tool discount applies to individually chosen tools, not bundles. */
export function quoteCart(items: CartItem[]): Quote {
  const lines: QuoteLine[] = [];
  for (const item of items) {
    const found = priceFor(item.kind, item.slugOrId, item.billing);
    if (found) lines.push({ ...item, ...found });
  }
  const tools = lines.filter((l) => l.kind === "product").length;
  const discountRate = tools >= 3 ? 0.1 : tools === 2 ? 0.05 : 0;
  const total = (billing: BillingPlan) =>
    Math.round(
      lines
        .filter((l) => l.billing === billing)
        .reduce((sum, l) => sum + l.price * (l.kind === "product" ? 1 - discountRate : 1), 0)
    );
  const install = lines.filter((l) => l.install).length * INSTALL_PRICE;
  return {
    lines,
    discountRate,
    monthly: total("monthly"),
    annual: total("annual"),
    oneTime: total("lifetime") + install,
  };
}

/** Validates untrusted cart data from storage or a request body. */
export function parseCartItems(input: unknown): CartItem[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const items: CartItem[] = [];
  for (const raw of input.slice(0, 30)) {
    if (!raw || (raw.kind !== "product" && raw.kind !== "bundle")) continue;
    if (!["monthly", "annual", "lifetime"].includes(raw.billing)) continue;
    const id = `${raw.kind}:${raw.slugOrId}`;
    if (seen.has(id) || !priceFor(raw.kind, raw.slugOrId, raw.billing)) continue;
    seen.add(id);
    items.push({ id, kind: raw.kind, slugOrId: raw.slugOrId, billing: raw.billing, install: Boolean(raw.install) });
  }
  return items;
}

export function describeQuote(quote: Quote): string {
  return [
    ...quote.lines.map(
      (l) => `- ${l.title} (${PLAN_LABELS[l.billing]}) $${l.price}${l.install ? ` + installation $${INSTALL_PRICE}` : ""}`
    ),
    `Multi-tool discount: ${Math.round(quote.discountRate * 100)}%`,
    `Due monthly: $${quote.monthly} | Due yearly: $${quote.annual} | Due once: $${quote.oneTime}`,
  ].join("\n");
}

/** Multi-tool discount rate, kept for the standalone helper used by tests. */
export function calculateBundlePrice(basePriceTotal: number, productCount: number) {
  const safeBase = Math.max(0, basePriceTotal);
  const discountRate = productCount >= 3 ? 0.1 : productCount === 2 ? 0.05 : 0;
  const discountAmount = Math.round(safeBase * discountRate);
  return { discountRate, discountAmount, finalPrice: safeBase - discountAmount };
}
