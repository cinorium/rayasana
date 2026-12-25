import type { BundleDefinition, PricingTier } from "@/types/platform";

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "standard-setup",
    name: "Standard Setup",
    priceRangeLabel: "$499–$799",
    numericStartingPrice: 499,
    billingCycle: "one-time",
    category: "licensing",
    description:
      "Fast deployment of a flagship Rayasana tool with your logo, brand colors, and standard CTA configuration.",
    inclusions: [
      "Single product commercial license",
      "Brand token styling (colors, radius, logo slot)",
      "Responsive embed snippet & documentation",
      "Printable report branding",
    ],
  },
  {
    id: "professional-customization",
    name: "Professional Customization",
    priceRangeLabel: "$900–$1,500",
    numericStartingPrice: 900,
    billingCycle: "one-time",
    category: "customization",
    highlighted: true,
    description:
      "Tailored field defaults, optional module toggling, custom copy/disclaimers, and CRM/CTA lead routing.",
    inclusions: [
      "Isolated client configuration preset",
      "Custom field visibility & default assumptions",
      "Custom results layout (split or stacked)",
      "Webhook / lead-capture CTA wiring",
    ],
  },
  {
    id: "advanced-custom",
    name: "Advanced Custom Implementation",
    priceRangeLabel: "$1,800–$3,500+",
    numericStartingPrice: 1800,
    billingCycle: "one-time",
    category: "custom-dev",
    description:
      "Dedicated client instance, bespoke calculation rules, multi-step workflows, or API integration.",
    inclusions: [
      "Custom calculation modules & validation rules",
      "Standalone Vercel/GitHub deployment package",
      "Custom analytics & CRM integration hooks",
      "Dedicated QA & performance tuning",
    ],
  },
  {
    id: "ongoing-maintenance",
    name: "Ongoing Maintenance",
    priceRangeLabel: "$49–$149/month",
    numericStartingPrice: 49,
    billingCycle: "monthly",
    category: "maintenance",
    description:
      "Managed hosting, security updates, browser compatibility checks, and minor assumption updates.",
    inclusions: [
      "Hosted embed availability & SSL",
      "Framework & dependency security patches",
      "Quarterly config/rate assumption updates",
      "Priority email support",
    ],
  },
];

/**
 * Configurable bundle discount schedule.
 * Clamped safely between 0 and 0.40 to prevent unintended negative totals.
 */
export const BUNDLE_DISCOUNT_RULES: Record<number, number> = {
  1: 0,
  2: 0.05, // 5% off two products
  3: 0.1,  // 10% off three products
};

export function calculateBundlePrice(basePriceTotal: number, productCount: number) {
  const safeBase = Math.max(0, basePriceTotal);
  const rawRate = BUNDLE_DISCOUNT_RULES[productCount] ?? (productCount >= 3 ? 0.1 : 0);
  const discountRate = Math.min(0.4, Math.max(0, rawRate));
  const discountAmount = Math.round(safeBase * discountRate);
  const finalPrice = Math.max(0, safeBase - discountAmount);
  return { discountRate, discountAmount, finalPrice };
}

function makeBundle(
  id: string,
  title: string,
  industry: BundleDefinition["industry"],
  description: string,
  productCount: number,
  unitPrice: number,
  includedItems: string[]
): BundleDefinition {
  const basePriceTotal = unitPrice * productCount;
  const { discountRate, finalPrice } = calculateBundlePrice(basePriceTotal, productCount);
  return {
    id,
    title,
    industry,
    description,
    productCount,
    includedItems,
    basePriceTotal,
    discountRate,
    finalPrice,
  };
}

export const PRODUCT_BUNDLES: BundleDefinition[] = [
  makeBundle(
    "mortgage-tool-bundle-2",
    "Mortgage Tool Bundle (2 Tools)",
    "finance",
    "US Mortgage Calculator paired with an additional Finance & Lending module (e.g., Refinance or Affordability extension).",
    2,
    1000,
    ["US Mortgage Calculator", "Secondary Lending Module (5% Bundle Savings)"]
  ),
  makeBundle(
    "complete-mortgage-suite-3",
    "Complete Mortgage Suite (3 Tools)",
    "finance",
    "Three-product Finance suite for lenders and advisory teams with transparent 10% multi-tool savings.",
    3,
    1000,
    ["US Mortgage Calculator", "Property Investment Analysis", "Refinance / Closing Cost Module"]
  ),
  makeBundle(
    "proptech-investor-bundle-2",
    "PropTech Investor Bundle (2 Tools)",
    "property",
    "Combines Property Investment Calculator and Mortgage Calculator for residential & commercial brokerages.",
    2,
    1075,
    ["Property Investment Calculator", "US Mortgage Calculator"]
  ),
  makeBundle(
    "cross-industry-suite-3",
    "Full Rayasana 3-Industry Suite",
    "legal",
    "All three flagship tools—Finance, Property, and Legal—licensed together with 10% suite savings.",
    3,
    1033,
    ["US Mortgage Calculator", "Property Investment Calculator", "Legal Fee Calculator"]
  ),
];
