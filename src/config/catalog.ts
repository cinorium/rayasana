import type { IndustrySlug, ProductCatalogItem, ProductSlug, ProductFaq } from "@/types/platform";

type NewTool = [
  slug: ProductSlug,
  shortName: string,
  title: string,
  industry: IndustrySlug,
  monthly: number,
  lifetime: number,
  summary: string,
  features: string[],
];

const INDUSTRY_LABELS: Record<IndustrySlug, string> = {
  finance: "Finance / FinTech",
  property: "Property / PropTech",
  legal: "Legal / LegalTech",
  "home-services": "Home Services",
};

const NEW_TOOLS: NewTool[] = [
  ["hvac-estimator", "HVAC Estimator", "HVAC Replacement Estimator", "home-services", 59, 900,
    "Homeowners get a suggested system size and installed price range using your own rate per ton.",
    ["Sizing from area, climate and insulation", "AC, furnace and heat pump options", "Your price per ton and ductwork price"]],
  ["roofing-estimator", "Roofing Estimator", "Roof Replacement Estimator", "home-services", 59, 900,
    "Turns home footprint, pitch and material into roofing squares and a price range.",
    ["Asphalt, metal and tile", "Pitch and 10% waste allowance", "Your price per square and tear-off rate"]],
  ["solar-savings-estimator", "Solar Estimator", "Solar Savings Estimator", "home-services", 59, 900,
    "Estimates system size, net cost, first-year savings and simple payback from a monthly bill.",
    ["Bill-based system sizing", "Editable sun hours and cost per watt", "Editable incentive percentage"]],
  ["ev-charger-estimator", "EV & Panel Estimator", "EV Charger & Panel Estimator", "home-services", 39, 600,
    "Prices a Level 2 charger install, wire run, panel upgrade, trenching and permit.",
    ["Panel upgrade option", "Per-foot wiring price", "Itemized breakdown"]],
  ["water-heater-estimator", "Water Heater Estimator", "Water Heater Replacement Estimator", "home-services", 39, 600,
    "Compares tank, tankless and heat pump replacement pricing with a suggested size.",
    ["Household-based sizing", "Relocation and line upgrade options", "Your installed prices"]],
  ["refinance-calculator", "Refinance Calculator", "Refinance Break-Even Calculator", "finance", 49, 750,
    "Shows borrowers their monthly savings, break-even month and lifetime interest difference.",
    ["Current vs. new loan comparison", "Closing cost break-even", "Lifetime cost difference"]],
  ["home-affordability-calculator", "Affordability Calculator", "Home Affordability Calculator", "finance", 49, 750,
    "Estimates the maximum home price a buyer can carry from income, debts and down payment.",
    ["Debt-to-income based", "Includes property tax and insurance", "Captures buyers before they apply"]],
];

const METHODS: Partial<Record<ProductSlug, ProductFaq>> = {
  "hvac-estimator": { question: "How is the system size estimated?", answer: "Area is divided by a climate factor (about 500 to 700 sq ft per ton), adjusted for insulation and rounded to the nearest half ton between 1.5 and 5 tons. It is a rule of thumb, not a Manual J calculation." },
  "roofing-estimator": { question: "How are roofing squares calculated?", answer: "Home footprint is multiplied by a pitch factor and a 10% waste allowance, then divided by 100. One square covers 100 sq ft of roof." },
  "solar-savings-estimator": { question: "How is solar payback calculated?", answer: "The monthly bill and electricity rate give yearly usage. System size comes from peak sun hours with 80% system efficiency, and simple payback is net cost divided by first-year savings." },
  "ev-charger-estimator": { question: "What affects EV charger installation cost?", answer: "Charger hardware, labor, the wire run from the panel, a panel upgrade if needed, trenching to a detached garage and the permit." },
  "water-heater-estimator": { question: "What size water heater is suggested?", answer: "40 gallons for up to two people, 50 gallons for three or four, and 75 gallons for larger households. Tankless options are shown as a flow rate range." },
  "refinance-calculator": { question: "How is the refinance break-even point calculated?", answer: "Closing costs are divided by the monthly principal and interest savings, giving the number of months needed to recover them." },
  "home-affordability-calculator": { question: "How is the maximum home price calculated?", answer: "The debt-to-income limit sets a monthly housing budget after existing debts. The price is the highest one whose loan payment, property tax and insurance fit that budget." },
};

const NEW_PRODUCTS: ProductCatalogItem[] = NEW_TOOLS.map(
  ([slug, shortName, title, industry, monthlyPrice, baseLicensePrice, summary, keyFeatures]) => ({
    slug,
    shortName,
    title,
    industry,
    industryLabel: INDUSTRY_LABELS[industry],
    tagline: summary,
    summary,
    monthlyPrice,
    baseLicensePrice,
    featured: true,
    keyFeatures,
    howItWorks: [
      { step: "1. Visitor enters details", detail: "A few simple fields, designed for phones." },
      { step: "2. Sees an estimate", detail: "Calculated instantly from your own assumptions." },
      { step: "3. You get the lead", detail: "Their contact details arrive with the estimate summary." },
    ],
    professionalBenefits: [
      "Gives visitors a reason to leave their contact details.",
      "Filters enquiries by budget before the first call.",
      "Runs on your website with your name and colors.",
    ],
    customizationOptions: ["Your prices and defaults", "Your brand colors and name", "Your lead email address"],
    relatedSlugs: [],
    faqs: [
      METHODS[slug]!,
      { question: "Are these our real prices?", answer: "The demo uses editable sample rates. Your licensed version uses the rates you give us." },
      { question: "Is the result a binding quote?", answer: "No. Every result is labelled as an estimate that needs confirmation." },
    ],
  })
);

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
  "home-services": {
    slug: "home-services",
    name: "Home Services",
    headline: "Instant estimate tools that turn visitors into booked jobs",
    description:
      "Give HVAC, roofing, solar, electrical and plumbing customers a price range on your website, and receive their contact details with the estimate they built.",
    audience: ["HVAC Contractors", "Roofing Companies", "Solar Installers", "Electricians", "Plumbers"],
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
    monthlyPrice: 79,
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
    monthlyPrice: 89,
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
    monthlyPrice: 69,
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
  ...NEW_PRODUCTS,
];

export function getProductBySlug(slug: string): ProductCatalogItem | undefined {
  return PRODUCT_CATALOG.find((p) => p.slug === slug);
}

export function getProductsByIndustry(industry: IndustrySlug): ProductCatalogItem[] {
  return PRODUCT_CATALOG.filter((p) => p.industry === industry);
}
