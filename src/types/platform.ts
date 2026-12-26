export type IndustrySlug = "finance" | "property" | "legal" | "home-services";

export type ProductSlug =
  | "mortgage-calculator"
  | "property-investment-calculator"
  | "legal-fee-calculator"
  | "hvac-estimator"
  | "roofing-estimator"
  | "solar-savings-estimator"
  | "ev-charger-estimator"
  | "water-heater-estimator"
  | "refinance-calculator"
  | "home-affordability-calculator";

export interface ThemeTokens {
  primary: string;
  accent: string;
  highlight: string;
  bg: string;
  surface: string;
  surfaceCard: string;
  border: string;
  text: string;
  textMuted: string;
  onPrimary: string;
  onAccent: string;
  radius: string;
  radiusBtn: string;
  fontSans: string;
}

export interface ClientBranding {
  companyName: string;
  wordmarkText?: string;
  logoUrl?: string;
  logoAlt?: string;
  showPoweredBy?: boolean;
  reportFooterNote?: string;
}

export interface ClientCtaConfig {
  label: string;
  href: string;
  description?: string;
  variant?: "accent" | "primary";
}

export interface ClientProductFeatures {
  enableTaxesAndInsurance?: boolean;
  enablePmi?: boolean;
  enableHoaAndExtra?: boolean;
  enableAmortizationSchedule?: boolean;
  enableComparison?: boolean;
  enableCharts?: boolean;
  enablePrintReport?: boolean;
  enableAppreciationProjection?: boolean;
  enableExpensesBreakdown?: boolean;
  enableRetainerAndExpenses?: boolean;
  resultsLayout?: "split" | "stacked";
}

export interface ClientConfig {
  id: string;
  name: string;
  productSlug: ProductSlug;
  theme: Partial<ThemeTokens>;
  branding: ClientBranding;
  cta: ClientCtaConfig;
  features: ClientProductFeatures;
  defaults?: Record<string, number | string | boolean>;
  disclaimerOverride?: string;
  /** Set for paying clients: removes the demo notice on embeds. */
  licensed?: boolean;
  /** Websites allowed to frame a licensed embed, e.g. "https://acme.com". */
  allowedDomains?: string[];
  /** Where leads captured by this client's tool are emailed. */
  leadEmail?: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductCatalogItem {
  slug: ProductSlug;
  title: string;
  shortName: string;
  industry: IndustrySlug;
  industryLabel: string;
  tagline: string;
  summary: string;
  /** One-time license price (USD). */
  baseLicensePrice: number;
  /** Hosted subscription price per month (USD). */
  monthlyPrice: number;
  featured: boolean;
  keyFeatures: string[];
  howItWorks: { step: string; detail: string }[];
  professionalBenefits: string[];
  customizationOptions: string[];
  relatedSlugs: ProductSlug[];
  faqs: ProductFaq[];
}

export type BillingPlan = "monthly" | "annual" | "lifetime";

export interface CartItem {
  id: string;
  kind: "product" | "bundle";
  slugOrId: string;
  billing: BillingPlan;
  /** Done-for-you installation on the client's website. */
  install: boolean;
}
