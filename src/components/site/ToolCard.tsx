import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  Droplets,
  Fan,
  Home,
  PiggyBank,
  Plug,
  RefreshCw,
  Scale,
  Sun,
  TrendingUp,
} from "lucide-react";
import type { ProductCatalogItem, ProductSlug } from "@/types/platform";
import { formatCurrency } from "@/lib/format";

const ICONS: Record<ProductSlug, typeof Home> = {
  "mortgage-calculator": Calculator,
  "property-investment-calculator": TrendingUp,
  "legal-fee-calculator": Scale,
  "hvac-estimator": Fan,
  "roofing-estimator": Home,
  "solar-savings-estimator": Sun,
  "ev-charger-estimator": Plug,
  "water-heater-estimator": Droplets,
  "refinance-calculator": RefreshCw,
  "home-affordability-calculator": PiggyBank,
};

const TINTS = ["#DCE8DA", "#F9E0D2", "#E5DDEC", "#FBEBC2", "#D9E7EA"];

export function ToolCard({ tool, index }: { tool: ProductCatalogItem; index: number }) {
  const Icon = ICONS[tool.slug];
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between gap-6 rounded-2xl border border-white/70 p-6 shadow-[var(--ray-shadow-sm)] transition hover:-translate-y-1 hover:shadow-[var(--ray-shadow-md)]"
      style={{ backgroundColor: TINTS[index % TINTS.length] }}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ray-primary)] text-[var(--ray-on-primary)]">
            <Icon size={20} />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ray-primary)]">
            {tool.industryLabel}
          </span>
        </div>
        <h3 className="mt-5 font-display text-xl text-[var(--ray-primary)]">{tool.title}</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--ray-text-muted)]">{tool.tagline}</p>
      </div>
      <div className="flex items-center justify-between border-t border-[var(--ray-primary)]/15 pt-4 text-[var(--ray-primary)]">
        <span className="text-sm font-semibold">{formatCurrency(tool.monthlyPrice)}/month</span>
        <span className="inline-flex items-center gap-1 text-xs font-bold">
          Try demo <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}
