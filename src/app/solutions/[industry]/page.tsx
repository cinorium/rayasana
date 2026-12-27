import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRY_METADATA, getProductsByIndustry } from "@/config/catalog";
import type { IndustrySlug } from "@/types/platform";
import { formatCurrency } from "@/lib/format";

type Props = { params: Promise<{ industry: string }> };

export async function generateStaticParams() {
  return Object.keys(INDUSTRY_METADATA).map((industry) => ({ industry }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const meta = INDUSTRY_METADATA[industry as IndustrySlug];
  if (!meta) return { title: "Solution Not Found" };
  return {
    title: `${meta.name} Calculators & Estimate Tools`,
    description: meta.description,
    alternates: { canonical: `/solutions/${meta.slug}` },
  };
}

export default async function IndustrySolutionPage({ params }: Props) {
  const { industry } = await params;
  const meta = INDUSTRY_METADATA[industry as IndustrySlug];
  if (!meta) notFound();

  const tools = getProductsByIndustry(meta.slug);

  return (
    <div className="bg-[var(--ray-bg)]">
      <section className="border-b bg-[var(--ray-surface)]" style={{ borderColor: "var(--ray-border)" }}>
        <div className="mx-auto max-w-7xl space-y-4 px-5 py-12 sm:px-6 sm:py-16">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
            <span className="h-[2px] w-7 bg-[var(--ray-highlight)]" />
            {meta.name}
          </p>
          <h1 className="max-w-3xl font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-5xl">
            {meta.headline}
          </h1>
          <p className="max-w-2xl text-[15px] leading-7 sm:text-base" style={{ color: "var(--ray-text-muted)" }}>
            {meta.description}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-5 py-12 sm:px-6 sm:py-16">
        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-[var(--ray-primary)]">Ideal For</h2>
          <div className="flex flex-wrap gap-2">
            {meta.audience.map((aud) => (
              <span
                key={aud}
                className="rounded-lg border px-3.5 py-1.5 text-xs font-medium text-[var(--ray-primary)] shadow-[var(--ray-shadow-sm)]"
                style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
              >
                {aud}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Tools in {meta.name}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {tools.map((tool) => (
              <div
                key={tool.slug}
                className="group flex flex-col justify-between gap-6 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--ray-primary)]/40 hover:shadow-[var(--ray-shadow-md)]"
                style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
              >
                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-semibold text-[var(--ray-primary)]">{tool.title}</h3>
                  <p className="text-sm leading-6" style={{ color: "var(--ray-text-muted)" }}>{tool.summary}</p>
                </div>
                <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: "var(--ray-border)" }}>
                  <span className="text-xs font-semibold text-[var(--ray-primary)] tabular-nums">From {formatCurrency(tool.baseLicensePrice)}</span>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors group-hover:bg-[var(--ray-accent)] group-hover:text-[var(--ray-on-accent)]"
                    style={{ backgroundColor: "var(--ray-primary)", color: "var(--ray-on-primary)" }}
                  >
                    Open Interactive Tool
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
