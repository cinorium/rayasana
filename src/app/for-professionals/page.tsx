import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Lead Generation Tools for Professionals",
  description:
    "How contractors, lenders, brokerages and law firms use estimate calculators on their websites to capture qualified leads.",
  alternates: { canonical: "/for-professionals" },
};

export default function ForProfessionalsPage() {
  return (
    <div className="bg-[var(--ray-bg)]">
      <section className="border-b bg-[var(--ray-surface)]" style={{ borderColor: "var(--ray-border)" }}>
        <div className="mx-auto max-w-6xl space-y-4 px-5 py-12 sm:px-6 sm:py-16">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
            <span className="h-[2px] w-7 bg-[var(--ray-highlight)]" />
            For Professionals
          </p>
          <h1 className="max-w-3xl font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-5xl">
            Built for Client-Facing Professionals
          </h1>
          <p className="max-w-2xl text-[15px] leading-7 sm:text-base" style={{ color: "var(--ray-text-muted)" }}>
            Rayasana turns complex financial, property, and legal fee scenarios into structured,
            brand-consistent client experiences.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              index: "00",
              title: "Home Service Contractors",
              body: "Show a price range for HVAC, roofing, solar, electrical and plumbing jobs, and receive the lead.",
              href: "/solutions/home-services",
            },
            {
              index: "01",
              title: "Financial Advisors & Lenders",
              body: "Replace static rate tables with interactive PITI, PMI, and amortization modeling paired directly with consultation CTAs.",
              href: "/tools/mortgage-calculator",
            },
            {
              index: "02",
              title: "Brokerages & PropTech Teams",
              body: "Standardize cap rate, NOI, and cash-on-cash underwriting across every property listing and investor deck.",
              href: "/tools/property-investment-calculator",
            },
            {
              index: "03",
              title: "Law Firms & Legal Ops",
              body: "Provide transparent hourly, fixed, and hybrid matter estimates with custom rate cards and retainer clarity.",
              href: "/tools/legal-fee-calculator",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="group flex flex-col justify-between gap-6 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--ray-primary)]/40 hover:shadow-[var(--ray-shadow-md)]"
              style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
            >
              <div className="space-y-3">
                <span className="font-display text-xs font-semibold text-[var(--ray-text-muted)]/60">
                  {card.index}
                </span>
                <h2 className="font-display text-lg font-semibold text-[var(--ray-primary)]">{card.title}</h2>
                <p className="text-sm leading-6" style={{ color: "var(--ray-text-muted)" }}>{card.body}</p>
              </div>
              <Link
                href={card.href}
                className="inline-flex items-center gap-1.5 border-t pt-4 text-xs font-bold text-[var(--ray-primary)] transition-colors group-hover:text-[var(--ray-highlight)]"
                style={{ borderColor: "var(--ray-border)" }}
              >
                Inspect Flagship Tool
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
