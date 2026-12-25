export type IndustrySlug = "finance" | "property" | "legal";

export type ProductSlug =
  | "mortgage-calculator"
  | "property-investment-calculator"
  | "legal-fee-calculator";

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
  baseLicensePrice: number;
  featured: boolean;
  keyFeatures: string[];
  howItWorks: { step: string; detail: string }[];
  professionalBenefits: string[];
  customizationOptions: string[];
  relatedSlugs: ProductSlug[];
  faqs: ProductFaq[];
}

export interface PricingTier {
  id: string;
  name: string;
  priceRangeLabel: string;
  numericStartingPrice: number;
  billingCycle: "one-time" | "monthly";
  category: "licensing" | "customization" | "custom-dev" | "maintenance";
  description: string;
  inclusions: string[];
  highlighted?: boolean;
}

export interface BundleDefinition {
  id: string;
  title: string;
  industry: IndustrySlug;
  description: string;
  productCount: number;
  includedItems: string[];
  basePriceTotal: number;
  discountRate: number;
  finalPrice: number;
}

export interface CartItem {
  id: string;
  kind: "product" | "bundle";
  slugOrId: string;
  title: string;
  categoryLabel: string;
  baseOneTimePrice: number;
  customizationTierId: string;
  customizationPrice: number;
  maintenanceTierId: string | null;
  maintenanceMonthlyPrice: number;
  quantity: number;
}
