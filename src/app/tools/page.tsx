import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PRODUCT_CATALOG } from "@/config/catalog";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Professional Digital Tools & Calculators",
  description:
    "Explore Rayasana's US-focused Mortgage, Property Investment, and Legal Fee calculators built for customizable B2B and B2B2C deployment.",
  alternates: { canonical: "/tools" },
};

export default function ToolsDirectoryPage() {
  return (
    <div className="bg-[var(--ray-bg)]">
      {/* Header Band */}
      <section
        className="border-b bg-[var(--ray-surface)]"
        style={{ borderColor: "var(--ray-border)" }}
      >
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
            <span className="h-[2px] w-7 bg-[var(--ray-highlight)]" />
            Product Catalog
          </p>
          <h1 className="max-w-3xl font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-5xl">
            Professional Tools Directory
          </h1>
          <p
            className="mt-4 max-w-2xl text-[15px] leading-7 sm:text-base"
            style={{ color: "var(--ray-text-muted)" }}
          >
            Every Rayasana tool is built on a shared configurable engine with
            client-isolated themes, printable reports, and embed support.
          </p>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRODUCT_CATALOG.map((tool, index) => (
            <article
              key={tool.slug}
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-xl border bg-white p-6 shadow-[var(--ray-shadow-sm)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--ray-primary)]/40 hover:shadow-[var(--ray-shadow-md)]"
              style={{ borderColor: "var(--ray-border)" }}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{ backgroundColor: "var(--ray-accent)" }}
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ray-primary)]">
                    {tool.industryLabel}
                  </span>
                  <span className="font-display text-xs font-medium text-[var(--ray-text-muted)]/60 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-[var(--ray-primary)]">
                    {tool.title}
                  </h2>
                  <p
                    className="mt-2.5 text-sm leading-6"
                    style={{ color: "var(--ray-text-muted)" }}
                  >
                    {tool.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 text-xs leading-5 text-[var(--ray-text-muted)]">
                  {tool.keyFeatures.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--ray-accent)" }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="flex items-center justify-between border-t pt-5"
                style={{ borderColor: "var(--ray-border)" }}
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ray-text-muted)]">
                    License from
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-[var(--ray-primary)] tabular-nums">
                    {formatCurrency(tool.baseLicensePrice)}
                  </p>
                </div>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors group-hover:bg-[var(--ray-accent)] group-hover:text-[var(--ray-on-accent)]"
                  style={{
                    backgroundColor: "var(--ray-primary)",
                    color: "var(--ray-on-primary)",
                  }}
                >
                  <span>Launch Tool</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
