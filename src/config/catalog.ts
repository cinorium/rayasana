import type { IndustrySlug, ProductCatalogItem, ProductSlug } from "@/types/platform";

export const INDUSTRY_METADATA: Record<
  IndustrySlug,
  {
    slug: IndustrySlug;
    name: string;
    headline: string;
    description: string;
    audience: string[];
  }
> = {
  finance: {
    slug: "finance",
    name: "Finance & FinTech",
    headline: "Client-ready financial modeling & lending calculators",
    description:
      "Equip mortgage lenders, credit unions, and wealth advisors with transparent, brand-matched US calculation workflows that turn passive visitors into qualified consultations.",
    audience: ["Mortgage Brokers & Loan Officers", "Regional Banks & Credit Unions", "RIAs & Financial Planners"],
  },
  property: {
    slug: "property",
    name: "Property & PropTech",
    headline: "Underwriting & yield analysis tools for real estate teams",
    description:
      "Deliver interactive cash flow, cap rate, and financing analysis directly inside property portals, brokerage sites, and investor decks.",
    audience: ["Commercial & Residential Brokerages", "Real Estate Investment Platforms", "Property Management Firms"],
  },
  legal: {
    slug: "legal",
    name: "Legal & LegalTech",
    headline: "Transparent fee estimation & intake tools for modern firms",
    description:
      "Standardize hourly, fixed, and hybrid fee estimates with configurable firm rate cards, retainer visibility, and client-facing summaries.",
    audience: ["Boutique & Mid-Size Law Firms", "Legal Operations Teams", "Online Legal Intake Portals"],
  },
};

export const PRODUCT_CATALOG: ProductCatalogItem[] = [
  {
    slug: "mortgage-calculator",
    title: "US Mortgage Calculator",
    shortName: "Mortgage Calculator",
    industry: "finance",
    industryLabel: "Finance / FinTech",
    tagline: "PITI, PMI, HOA, amortization & side-by-side loan scenario comparisons.",
    summary:
      "A configurable US residential mortgage suite supporting down payment dollar/percentage sync, automatic LTV-based PMI logic, escrow breakdown, full amortization schedules, and branded PDF reports.",
    baseLicensePrice: 1000,
    featured: true,
    keyFeatures: [
      "Synchronized down payment ($ and %) with instant Loan-to-Value (LTV) tracking",
      "Optional property tax, homeowners insurance, HOA, and PMI modules",
      "Side-by-side loan scenario comparison (e.g., 30-year vs. 15-year fixed)",
      "Interactive principal vs. interest visual breakdown and annual amortization table",
      "Print-ready and PDF-exportable borrower summary with client branding",
    ],
    howItWorks: [
      { step: "1. Enter Property & Loan Terms", detail: "Configure purchase price, down payment, interest rate, and term." },
      { step: "2. Toggle Escrow & Local Costs", detail: "Enable or hide taxes, insurance, PMI, and HOA based on your client preset." },
      { step: "3. Compare & Export", detail: "Compare an alternative rate or term and print a branded borrower summary." },
    ],
    professionalBenefits: [
      "Captures high-intent borrowers with configurable consultation CTAs.",
      "Eliminates misleading assumptions through clear US estimate disclosures.",
      "Matches your firm's typography, palette, and field complexity without rewriting code.",
    ],
    customizationOptions: [
      "Hide or show escrow, PMI, HOA, and amortization per client config",
      "Custom default home price, interest rate, and loan term assumptions",
      "Branded header logo slot, color tokens, and custom post-calculation CTA",
    ],
    relatedSlugs: ["property-investment-calculator"],
    faqs: [
      {
        question: "Can we hide taxes, insurance, or PMI for a streamlined lead-gen layout?",
        answer:
          "Yes. Each client configuration independently toggles escrow, PMI, HOA, amortization, and comparison views without altering core calculation logic.",
      },
      {
        question: "Are the calculated outputs official loan offers?",
        answer:
          "No. Every Rayasana mortgage view clearly labels outputs as educational estimates subject to lender underwriting and official Loan Estimates.",
      },
    ],
  },
  {
    slug: "property-investment-calculator",
    title: "Property Investment Calculator",
    shortName: "Property Investment Calculator",
    industry: "property",
    industryLabel: "Property / PropTech",
    tagline: "NOI, cap rate, cash-on-cash return, and cash flow underwriting.",
    summary:
      "Built for US real estate brokerages and PropTech platforms to analyze rental yield, vacancy, operating expenses, debt service, and optional non-guaranteed appreciation projections.",
    baseLicensePrice: 1150,
    featured: true,
    keyFeatures: [
      "Calculates Gross Rental Yield, Cap Rate, NOI, and Cash-on-Cash Return",
      "Configurable vacancy, property management, maintenance, taxes, and insurance",
      "Optional appreciation projection explicitly flagged as non-guaranteed",
      "Side-by-side financing or down-payment scenario comparison",
      "Printable investment brief with total cash required breakdown",
    ],
    howItWorks: [
      { step: "1. Set Acquisition & Financing", detail: "Input purchase price, down payment %, closing costs, rehab, and loan terms." },
      { step: "2. Model Income & Operating Costs", detail: "Factor in gross rent, vacancy rate, management %, taxes, and maintenance." },
      { step: "3. Evaluate Yield & Cash Flow", detail: "Inspect monthly cash flow, cap rate, Year-1 ROI, and scenario comparisons." },
    ],
    professionalBenefits: [
      "Standardizes deal screening across agents, analysts, and investor clients.",
      "Supports both quick broker snapshots and deep underwriting views.",
      "Embeds cleanly onto individual property detail pages via iframe.",
    ],
    customizationOptions: [
      "Toggle appreciation projection modules on or off by compliance preference",
      "Pre-populate market-specific tax, management, or vacancy defaults",
      "Apply brokerage branding and investor consultation CTAs",
    ],
    relatedSlugs: ["mortgage-calculator"],
    faqs: [
      {
        question: "Does the calculator treat property appreciation as guaranteed?",
        answer:
          "No. Appreciation is an optional sensitivity field and is explicitly labeled as a speculative assumption rather than a guaranteed return.",
      },
      {
        question: "How is Cap Rate calculated?",
        answer:
          "Cap Rate is calculated deterministically as Annual Net Operating Income (effective rental income minus operating expenses, excluding debt service) divided by property purchase price.",
      },
    ],
  },
  {
    slug: "legal-fee-calculator",
    title: "Legal Fee Calculator",
    shortName: "Legal Fee Calculator",
    industry: "legal",
    industryLabel: "Legal / LegalTech",
    tagline: "Hourly, fixed, and hybrid matter fee estimation with retainer tracking.",
    summary:
      "A professional fee transparency utility for US law firms supporting attorney/staff hourly rates, flat-fee service presets, itemized expenses, retainer reconciliation, and printable client summaries.",
    baseLicensePrice: 950,
    featured: true,
    keyFeatures: [
      "Supports Hourly, Fixed Fee, and Hybrid billing structures",
      "Configurable service category presets with firm-defined rate cards",
      "Separate attorney and paralegal/staff rate and hour modeling",
      "Itemized filing fees/disbursements and retainer credit calculation",
      "Client-facing printable estimate with explicit non-binding fee disclosures",
    ],
    howItWorks: [
      { step: "1. Choose Practice Category & Method", detail: "Select a matter type and Hourly, Fixed, or Hybrid billing." },
      { step: "2. Adjust Hours, Rates & Expenses", detail: "Customize attorney/staff hours, filing disbursements, and retainer." },
      { step: "3. Share Client Summary", detail: "Generate a clean itemized breakdown and printable intake estimate." },
    ],
    professionalBenefits: [
      "Reduces billing friction during initial client consultations.",
      "Adapts to each firm's internal billing rules without hardcoded legal fee schedules.",
      "Integrates with firm intake forms via configurable consultation CTAs.",
    ],
    customizationOptions: [
      "Pre-load your firm's practice areas, hourly rates, and retainer minimums",
      "Select stacked or split results presentation for intake portals",
      "Customize engagement disclaimers to match state bar guidelines",
    ],
    relatedSlugs: ["property-investment-calculator"],
    faqs: [
      {
        question: "Does Rayasana impose standard legal fee schedules?",
        answer:
          "No. All billing methods, service categories, hourly rates, and disclaimers are configurable per law firm.",
      },
      {
        question: "Is the output a binding legal quote?",
        answer:
          "No. Outputs are presented strictly as preliminary fee estimates pending conflict checks and a signed engagement agreement.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductCatalogItem | undefined {
  return PRODUCT_CATALOG.find((p) => p.slug === slug);
}

export function getProductsByIndustry(industry: IndustrySlug): ProductCatalogItem[] {
  return PRODUCT_CATALOG.filter((p) => p.industry === industry);
}
