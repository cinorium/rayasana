import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { getProductBySlug, PRODUCT_CATALOG } from "@/config/catalog";
import { getClientConfig, getClientsForProduct, personalizeDemo } from "@/config/clients";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { JsonLd } from "@/components/site/JsonLd";
import { AddProductToCartButton } from "@/components/site/AddProductToCartButton";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ client?: string; company?: string; color?: string }>;
};

export async function generateStaticParams() {
  return PRODUCT_CATALOG.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Tool Not Found" };
  return {
    title: product.title,
    description: product.summary,
    alternates: { canonical: `/tools/${product.slug}` },
  };
}

export default async function ToolDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { client: clientParam, company, color } = await searchParams;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const activeClient = personalizeDemo(getClientConfig(product.slug, clientParam), company, color);
  const availablePresets = getClientsForProduct(product.slug);
  const relatedProducts = product.relatedSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const url = `https://rayasana.cinorium.com/tools/${product.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: `Rayasana ${product.title}`,
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: product.summary,
        brand: { "@type": "Brand", name: "Rayasana" },
        offers: { "@type": "Offer", price: product.monthlyPrice, priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Tools", item: "https://rayasana.cinorium.com/tools" },
          { "@type": "ListItem", position: 2, name: product.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <JsonLd data={structuredData} />

      {/* Introduction */}
      <header className="flex flex-col justify-between gap-6 border-b pb-8 lg:flex-row lg:items-end" style={{ borderColor: "var(--ray-border)" }}>
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[var(--ray-text-muted)]">
            <Link href="/tools" className="transition-colors hover:text-[var(--ray-primary)]">Tools</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/solutions/${product.industry}`} className="transition-colors hover:text-[var(--ray-primary)]">{product.industryLabel}</Link>
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-4xl">{product.title}</h1>
          <p className="text-[15px] leading-7 sm:text-base" style={{ color: "var(--ray-text-muted)" }}>
            {product.summary}
          </p>
        </div>
        <AddProductToCartButton product={product} />
      </header>

      {/* Isolated Client Configuration Switcher */}
      {availablePresets.length > 1 && (
        <div
          className="p-4 border flex flex-wrap items-center justify-between gap-3 no-print"
          style={{
            backgroundColor: "var(--ray-surface)",
            borderColor: "var(--ray-border)",
            borderRadius: "var(--ray-radius)",
          }}
        >
          <div className="text-xs">
            <span className="font-bold">Live Client Configuration Demo:</span>{" "}
            <span className="opacity-80">
              Switch presets to verify isolated branding, field visibility, and CTA settings.
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {availablePresets.map((preset) => {
              const isSelected = preset.id === activeClient.id;
              return (
                <Link
                  key={preset.id}
                  href={`/tools/${product.slug}?client=${preset.id}`}
                  className="px-3 py-1.5 text-xs font-semibold border transition"
                  style={{
                    backgroundColor: isSelected ? "var(--ray-primary)" : "var(--ray-surface-card)",
                    color: isSelected ? "var(--ray-on-primary)" : "var(--ray-text)",
                    borderColor: "var(--ray-border)",
                    borderRadius: "var(--ray-radius-btn)",
                  }}
                >
                  {preset.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive Calculator */}
      <ToolRenderer slug={product.slug} client={activeClient} />

      {/* Features, How It Works, Benefits & Customization */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 no-print">
        <div
          className="space-y-4 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)]"
          style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
        >
          <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Key Capabilities</h2>
          <ul className="space-y-2.5 text-sm leading-6" style={{ color: "var(--ray-text-muted)" }}>
            {product.keyFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0" style={{ color: "var(--ray-accent)" }} />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="space-y-4 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)]"
          style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
        >
          <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">How It Works</h2>
          <div className="space-y-4">
            {product.howItWorks.map((item) => (
              <div key={item.step} className="border-l-2 pl-4" style={{ borderColor: "var(--ray-accent)" }}>
                <div className="text-sm font-semibold text-[var(--ray-primary)]">{item.step}</div>
                <div className="mt-0.5 text-xs leading-5" style={{ color: "var(--ray-text-muted)" }}>{item.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="space-y-4 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)]"
          style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
        >
          <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Benefits for Professionals</h2>
          <ul className="space-y-2.5 text-sm leading-6" style={{ color: "var(--ray-text-muted)" }}>
            {product.professionalBenefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0" style={{ color: "var(--ray-accent)" }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="space-y-4 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)]"
          style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
        >
          <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Client Customization &amp; Embedding</h2>
          <ul className="space-y-2.5 text-sm leading-6" style={{ color: "var(--ray-text-muted)" }}>
            {product.customizationOptions.map((c) => (
              <li key={c} className="flex items-start gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0" style={{ color: "var(--ray-accent)" }} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/embed-a-tool?tool=${product.slug}`}
            className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[var(--ray-primary)] transition-colors hover:text-[var(--ray-highlight)]"
          >
            Generate Embed Snippet for {product.shortName}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4 no-print">
        <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {product.faqs.map((faq) => (
            <div
              key={faq.question}
              className="space-y-1.5 rounded-xl border p-5 shadow-[var(--ray-shadow-sm)]"
              style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
            >
              <h3 className="text-sm font-semibold text-[var(--ray-primary)]">{faq.question}</h3>
              <p className="text-xs leading-6" style={{ color: "var(--ray-text-muted)" }}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Tools */}
      {relatedProducts.length > 0 && (
        <section className="space-y-4 no-print">
          <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Related Tools</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/tools/${rel.slug}`}
                className="group block rounded-xl border p-5 shadow-[var(--ray-shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-[var(--ray-primary)]/40 hover:shadow-[var(--ray-shadow-md)]"
                style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ray-primary)]">{rel.industryLabel}</div>
                    <div className="mt-1 font-display text-base font-semibold text-[var(--ray-primary)]">{rel.title}</div>
                    <div className="mt-1 text-xs leading-5" style={{ color: "var(--ray-text-muted)" }}>{rel.tagline}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ray-text-muted)] transition-colors group-hover:text-[var(--ray-primary)]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
