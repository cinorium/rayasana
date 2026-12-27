import type { ClientConfig, ProductSlug } from "@/types/platform";
import { ESTIMATORS, type EstimatorSlug } from "../lib/estimators/definitions";

const CLIENT_PRESETS: Record<string, ClientConfig> = {
  "rayasana-mortgage": {
    id: "rayasana-mortgage",
    name: "Rayasana Flagship Mortgage",
    productSlug: "mortgage-calculator",
    theme: {},
    branding: {
      companyName: "Rayasana",
      wordmarkText: "Rayasana",
      showPoweredBy: false,
      reportFooterNote: "Generated via Rayasana Financial Tools (rayasana.cinorium.com)",
    },
    cta: {
      label: "License This Mortgage Tool",
      href: "/pricing?product=mortgage-calculator",
      description: "Deploy this calculator on your advisory or lending site with custom branding.",
      variant: "accent",
    },
    features: {
      enableTaxesAndInsurance: true,
      enablePmi: true,
      enableHoaAndExtra: true,
      enableAmortizationSchedule: true,
      enableComparison: true,
      enableCharts: true,
      enablePrintReport: true,
      resultsLayout: "split",
    },
  },
  // Client A: Full mortgage advisory setup with taxes, insurance, custom logo slot & consultation CTA
  "client-a-apex-mortgage": {
    id: "client-a-apex-mortgage",
    name: "Apex Home Lending (Client A)",
    productSlug: "mortgage-calculator",
    theme: {
      primary: "#13293D",
      accent: "#2A9D8F",
      highlight: "#E76F51",
      surface: "#E4F0EE",
    },
    branding: {
      companyName: "Apex Home Lending",
      wordmarkText: "Apex Home Lending",
      showPoweredBy: true,
      reportFooterNote: "Prepared with Apex Home Lending Interactive Estimate Suite.",
    },
    cta: {
      label: "Book a Loan Consultation",
      href: "/contact?source=client-a-apex-mortgage",
      description: "Speak with a licensed US mortgage advisor to review personalized rate options.",
      variant: "accent",
    },
    features: {
      enableTaxesAndInsurance: true,
      enablePmi: true,
      enableHoaAndExtra: true,
      enableAmortizationSchedule: true,
      enableComparison: true,
      enableCharts: true,
      enablePrintReport: true,
      resultsLayout: "split",
    },
    defaults: {
      homePrice: 525000,
      downPaymentPercent: 20,
      interestRate: 6.45,
      loanTermYears: 30,
    },
  },
  // Client B: Minimal P&I-only configuration with contact CTA
  "client-b-minimal-lending": {
    id: "client-b-minimal-lending",
    name: "Beacon Credit Advisors (Client B)",
    productSlug: "mortgage-calculator",
    theme: {
      primary: "#1F2937",
      accent: "#10B981",
      radius: "0.5rem",
    },
    branding: {
      companyName: "Beacon Credit Advisors",
      wordmarkText: "Beacon Credit",
      showPoweredBy: true,
    },
    cta: {
      label: "Contact Our Lending Desk",
      href: "/contact?source=client-b-minimal-lending",
      variant: "primary",
    },
    features: {
      enableTaxesAndInsurance: false,
      enablePmi: false,
      enableHoaAndExtra: false,
      enableAmortizationSchedule: false,
      enableComparison: false,
      enableCharts: true,
      enablePrintReport: true,
      resultsLayout: "stacked",
    },
  },
  "rayasana-property": {
    id: "rayasana-property",
    name: "Rayasana Flagship Property Investment",
    productSlug: "property-investment-calculator",
    theme: {},
    branding: {
      companyName: "Rayasana",
      wordmarkText: "Rayasana",
      showPoweredBy: false,
      reportFooterNote: "Generated via Rayasana PropTech Suite (rayasana.cinorium.com)",
    },
    cta: {
      label: "Customize for Your Brokerage",
      href: "/pricing?product=property-investment-calculator",
      description: "Embed investment underwriting tools directly into your brokerage or listing portal.",
      variant: "accent",
    },
    features: {
      enableExpensesBreakdown: true,
      enableAppreciationProjection: true,
      enableComparison: true,
      enableCharts: true,
      enablePrintReport: true,
      resultsLayout: "split",
    },
  },
  "rayasana-legal": {
    id: "rayasana-legal",
    name: "Rayasana Flagship Legal Fee Estimator",
    productSlug: "legal-fee-calculator",
    theme: {},
    branding: {
      companyName: "Rayasana",
      wordmarkText: "Rayasana",
      showPoweredBy: false,
      reportFooterNote: "Generated via Rayasana LegalTech Suite (rayasana.cinorium.com)",
    },
    cta: {
      label: "Deploy for Your Law Firm",
      href: "/pricing?product=legal-fee-calculator",
      description: "Configure practice-area billing rules, attorney rates, and client intake CTAs.",
      variant: "accent",
    },
    features: {
      enableRetainerAndExpenses: true,
      enableComparison: false,
      enableCharts: true,
      enablePrintReport: true,
      resultsLayout: "split",
    },
  },
  // Client C: Custom themed legal firm with stacked results layout
  "client-c-harbor-legal": {
    id: "client-c-harbor-legal",
    name: "Harbor & Vance LLP (Client C)",
    productSlug: "legal-fee-calculator",
    theme: {
      primary: "#1C2541",
      accent: "#C99A49",
      highlight: "#B85D43",
      bg: "#F8F7F4",
      surface: "#EAE6DC",
      radius: "0.375rem",
      radiusBtn: "0.25rem",
      onAccent: "#FFFFFF",
    },
    branding: {
      companyName: "Harbor & Vance LLP",
      wordmarkText: "Harbor & Vance LLP",
      showPoweredBy: true,
      reportFooterNote: "Preliminary fee range from Harbor & Vance LLP — subject to formal engagement letter.",
    },
    cta: {
      label: "Request Formal Engagement Scope",
      href: "/contact?source=client-c-harbor-legal",
      description: "Schedule an intake review with a practice partner.",
      variant: "primary",
    },
    features: {
      enableRetainerAndExpenses: true,
      enableCharts: true,
      enablePrintReport: true,
      resultsLayout: "stacked",
    },
    defaults: {
      attorneyRate: 425,
      staffRate: 165,
      retainerAmount: 3500,
    },
  },
};

// Paying clients are added here, for example:
// "acme-hvac": {
//   id: "acme-hvac", name: "Acme Heating", productSlug: "hvac-estimator",
//   licensed: true, allowedDomains: ["https://acmeheating.com"], leadEmail: "owner@acmeheating.com",
//   theme: { primary: "#14324A" }, branding: { companyName: "Acme Heating" },
//   cta: { label: "Book a visit", href: "https://acmeheating.com/contact" },
//   features: { enablePrintReport: true }, defaults: { ratePerTon: 3100 },
// },
for (const slug of Object.keys(ESTIMATORS) as EstimatorSlug[]) {
  CLIENT_PRESETS[`rayasana-${slug}`] = {
    id: `rayasana-${slug}`,
    name: "Rayasana Demo",
    productSlug: slug,
    theme: {},
    branding: { companyName: "Rayasana", showPoweredBy: false },
    cta: {
      label: "Get this on your website",
      href: `/pricing?product=${slug}`,
      description: "Use this tool on your own website with your prices and branding.",
      variant: "accent",
    },
    features: { enablePrintReport: true, resultsLayout: "split" },
  };
}

export const DEFAULT_CLIENT_BY_PRODUCT: Record<ProductSlug, string> = {
  "mortgage-calculator": "rayasana-mortgage",
  "property-investment-calculator": "rayasana-property",
  "legal-fee-calculator": "rayasana-legal",
  "hvac-estimator": "rayasana-hvac-estimator",
  "roofing-estimator": "rayasana-roofing-estimator",
  "solar-savings-estimator": "rayasana-solar-savings-estimator",
  "ev-charger-estimator": "rayasana-ev-charger-estimator",
  "water-heater-estimator": "rayasana-water-heater-estimator",
  "refinance-calculator": "rayasana-refinance-calculator",
  "home-affordability-calculator": "rayasana-home-affordability-calculator",
};

export function getClientConfig(productSlug: ProductSlug, clientId?: string | null): ClientConfig {
  if (clientId && Object.hasOwn(CLIENT_PRESETS, clientId)) {
    const candidate = CLIENT_PRESETS[clientId];
    if (candidate.productSlug === productSlug) {
      return candidate;
    }
  }
  return CLIENT_PRESETS[DEFAULT_CLIENT_BY_PRODUCT[productSlug]];
}

/** Server and client safe lookup by preset id. */
export function findClientById(clientId?: string | null): ClientConfig | undefined {
  return clientId && Object.hasOwn(CLIENT_PRESETS, clientId) ? CLIENT_PRESETS[clientId] : undefined;
}

export function getClientsForProduct(productSlug: ProductSlug): ClientConfig[] {
  return Object.values(CLIENT_PRESETS).filter((c) => c.productSlug === productSlug);
}

/**
 * Safely creates an isolated client configuration derived from an existing preset
 * without mutating the source preset.
 */
export function createClientFromPreset(
  baseClientId: string,
  overrides: Partial<Omit<ClientConfig, "id">> & { id: string }
): ClientConfig {
  const base = CLIENT_PRESETS[baseClientId];
  if (!base) {
    throw new Error(`Unknown base client preset: ${baseClientId}`);
  }
  return {
    ...base,
    ...overrides,
    theme: { ...base.theme, ...overrides.theme },
    branding: { ...base.branding, ...overrides.branding },
    cta: { ...base.cta, ...overrides.cta },
    features: { ...base.features, ...overrides.features },
    defaults: { ...base.defaults, ...overrides.defaults },
  };
}

/** Previews a demo with a prospect's name and color, for outreach links. */
export function personalizeDemo(client: ClientConfig, company?: unknown, color?: unknown): ClientConfig {
  if (client.licensed) return client;
  const name = typeof company === "string" ? company.trim().slice(0, 40) : "";
  const hex = typeof color === "string" && /^[0-9a-f]{6}$/i.test(color) ? `#${color}` : "";
  if (!name && !hex) return client;
  return {
    ...client,
    theme: { ...client.theme, ...(hex ? { primary: hex } : {}) },
    branding: name
      ? { companyName: name, wordmarkText: name, showPoweredBy: true }
      : client.branding,
  };
}
