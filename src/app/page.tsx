
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Workflow,
} from "lucide-react";

import { INDUSTRY_METADATA, PRODUCT_CATALOG } from "@/config/catalog";
import { formatCurrency } from "@/lib/format";

const capabilities = [
  {
    icon: Palette,
    number: "01",
    title: "Your brand, your experience.",
    description:
      "Bring your visual identity into the customer-facing experience with adaptable colors, typography, logos, and presentation.",
  },
  {
    icon: SlidersHorizontal,
    number: "02",
    title: "Configuration that makes sense.",
    description:
      "Adapt fields, defaults, disclosures, and settings around the way your business works.",
  },
  {
    icon: Workflow,
    number: "03",
    title: "Built to fit your workflow.",
    description:
      "Use a tool on Rayasana, embed it into your website, or discuss a tailored implementation.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "A dependable foundation.",
    description:
      "Structured calculation logic and presentation make products easier to maintain and improve.",
  },
];

const faqs = [
  {
    question: "Can I try a tool before purchasing?",
    answer:
      "Yes. Explore and test the available public tools on Rayasana before deciding on a commercial license.",
  },
  {
    question: "Can I embed a tool into my existing website?",
    answer:
      "Yes. Licensed tools can be embedded into supported websites, including WordPress, Webflow, and custom Next.js websites.",
  },
  {
    question: "Can a tool match my business branding?",
    answer:
      "Branding and configuration options depend on the selected product and license. Custom implementation can also be discussed.",
  },
  {
    question: "Is hosting included in the software license?",
    answer:
      "Hosted deployments have a separate hosting and maintenance arrangement. Annual renewal is recommended, with monthly billing also available.",
  },
];

export default function HomePage() {
  const categories = useMemo(
    () => ["All tools", ...Array.from(new Set(PRODUCT_CATALOG.map((tool) => tool.industryLabel)))],
    []
  );

  const [activeCategory, setActiveCategory] = useState("All tools");

  const filteredTools =
    activeCategory === "All tools"
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter(
          (tool) => tool.industryLabel === activeCategory
        );

  return (
    <div className="overflow-hidden bg-[var(--ray-bg)]">

      {/* HERO */}
<section
  className="relative overflow-hidden border-b bg-[var(--ray-surface)]"
  style={{ borderColor: "var(--ray-border)" }}
>
  <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-18 lg:px-12 lg:pb-24 lg:pt-22">

    <div className="mb-6 flex items-center gap-3">
      <span
        className="h-[2px] w-8"
        style={{ backgroundColor: "var(--ray-highlight)" }}
      />
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
        Professional Digital Tools
      </span>
    </div>

    <h1
      className="max-w-[1020px] font-display text-[clamp(2.35rem,5vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.045em]"
      style={{ color: "var(--ray-primary)" }}
    >
      Professional Calculators &amp; Decision Tools for{" "}
      <span className="underline decoration-[var(--ray-accent)] decoration-[3px] underline-offset-[6px]">
        Finance, Property and Legal Businesses.
      </span>
    </h1>

    <div className="mt-7 max-w-[740px]">
      <h2
        className="font-display text-lg font-semibold leading-snug tracking-tight sm:text-2xl"
        style={{ color: "var(--ray-primary)" }}
      >
        Replace manual calculations. Simplify complex decisions.
      </h2>

      <p
        className="mt-3 max-w-[660px] text-[15px] leading-7 sm:text-base"
        style={{ color: "var(--ray-text-muted)" }}
      >
        Move beyond spreadsheets, repetitive calculations, and generic
        tools. Rayasana builds practical, configurable software that helps
        professionals simplify complex workflows and deliver clearer
        experiences to their clients.
      </p>
    </div>

    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Link
        href="/tools"
        className="group inline-flex h-12 items-center gap-2.5 rounded-lg px-6 text-sm font-bold shadow-[var(--ray-shadow-sm)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--ray-shadow-md)]"
        style={{
          backgroundColor: "var(--ray-primary)",
          color: "var(--ray-on-primary)",
        }}
      >
        Explore Our Tools
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>

      <Link
        href="/contact"
        className="inline-flex h-12 items-center gap-2.5 rounded-lg border bg-white px-6 text-sm font-semibold shadow-[var(--ray-shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-[var(--ray-primary)]"
        style={{
          borderColor: "var(--ray-border)",
          color: "var(--ray-primary)",
        }}
      >
        Discuss Your Requirements
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>

    <div
      className="mt-12 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: "rgba(16,45,53,0.14)" }}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ray-text-muted)]">
        Industry Focus
      </p>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-2.5">
        {[
          "Finance & FinTech",
          "Property & PropTech",
          "Legal & LegalTech",
        ].map((industry) => (
          <span
            key={industry}
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: "var(--ray-primary)" }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--ray-accent)" }}
            />
            {industry}
          </span>
        ))}
      </div>
    </div>

  </div>
</section>

      {/* PRODUCT DISCOVERY */}
      <section className="relative px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ray-highlight)]">
                <span className="h-px w-8 bg-[var(--ray-highlight)]" />
                The Rayasana collection
              </p>
              <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
                Tools for decisions that matter.
              </h2>
            </div>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <p className="max-w-lg text-sm leading-7 text-[var(--ray-text-muted)]">
                Explore purpose-built tools for professional workflows.
                Each product is designed around a specific task, industry,
                and set of real-world decisions.
              </p>
              <Link href="/tools" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[var(--ray-primary)] hover:text-[var(--ray-highlight)]">
                View complete collection <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
            {/* Catalogue navigation */}
            <aside className="lg:border-r lg:border-[var(--ray-border)] lg:pr-7">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ray-text-muted)]">
                Browse by category
              </p>

              <div className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:overflow-visible">
                {categories.map((category) => {
                  const selected = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`flex shrink-0 items-center justify-between gap-4 rounded-xl px-4 py-3 text-left text-xs font-semibold transition ${
                        selected
                          ? "bg-[var(--ray-primary)] text-white"
                          : "bg-white text-[var(--ray-text-muted)] hover:bg-[var(--ray-surface)]"
                      }`}
                    >
                      {category}
                      {selected && <ChevronRight size={14} />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 hidden border-t border-[var(--ray-border)] pt-6 lg:block">
                <p className="text-xs font-semibold">Need a tailored tool?</p>
                <p className="mt-2 text-xs leading-6 text-[var(--ray-text-muted)]">
                  Tell us about your workflow and we can discuss a custom solution.
                </p>
                <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[var(--ray-primary)]">
                  Discuss your needs <ArrowUpRight size={14} />
                </Link>
              </div>
            </aside>

            {/* Product collection */}
            <div>
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs font-semibold text-[var(--ray-text-muted)]">
                  {activeCategory === "All tools" ? "All available products" : activeCategory}
                </p>
                <span className="text-[10px] text-[var(--ray-text-muted)]">
                  {filteredTools.length} {filteredTools.length === 1 ? "product" : "products"}
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredTools.map((tool, index) => (
                  <article
                    key={tool.slug}
                    className="group relative flex min-h-[296px] flex-col justify-between overflow-hidden rounded-xl border border-[var(--ray-border)] bg-white p-6 shadow-[var(--ray-shadow-sm)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--ray-primary)]/40 hover:shadow-[var(--ray-shadow-md)]"
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      style={{ backgroundColor: "var(--ray-accent)" }}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ray-primary)]">
                          {tool.industryLabel}
                        </span>
                        <span className="font-display text-xs font-medium text-[var(--ray-text-muted)]/60 tabular-nums">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-7 max-w-[280px] font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--ray-primary)]">
                        {tool.title}
                      </h3>

                      <p className="mt-3 text-[13px] leading-6 text-[var(--ray-text-muted)]">
                        {tool.summary}
                      </p>
                    </div>

                    <div className="mt-8 flex items-end justify-between border-t border-[var(--ray-border)] pt-5">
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
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--ray-primary)] px-4 text-xs font-semibold text-white transition-colors group-hover:bg-[var(--ray-accent)] group-hover:text-[var(--ray-on-accent)]"
                      >
                        Explore <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {filteredTools.length === 0 && (
                <div className="rounded-2xl border border-[var(--ray-border)] bg-white p-10 text-center">
                  <p className="text-sm font-semibold">No products in this category yet.</p>
                  <button
                    type="button"
                    onClick={() => setActiveCategory("All tools")}
                    className="mt-3 text-xs font-bold text-[var(--ray-primary)] underline underline-offset-4"
                  >
                    View all tools
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-[var(--ray-surface)] px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ray-highlight)]">
                <span className="h-px w-8 bg-[var(--ray-highlight)]" />
                Industry applications
              </p>
              <h2 className="max-w-lg font-display text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
                Built around the industries you serve.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[var(--ray-text-muted)]">
                Different industries face different decisions. Rayasana
                brings focused digital tools to the workflows that matter
                to professionals and their customers.
              </p>
            </div>

            <div className="divide-y divide-[var(--ray-primary)]/15 border-y border-[var(--ray-primary)]/15">
              {Object.values(INDUSTRY_METADATA).map((industry, index) => (
                <Link
                  key={industry.slug}
                  href={`/solutions/${industry.slug}`}
                  className="group grid gap-4 py-7 transition sm:grid-cols-[55px_1fr_40px] sm:items-center"
                >
                  <span className="font-display text-sm text-[var(--ray-text-muted)]/60">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] transition group-hover:text-[var(--ray-primary)]">
                      {industry.name}
                    </h3>
                    <p className="mt-2 max-w-xl text-xs leading-6 text-[var(--ray-text-muted)]">
                      {industry.description}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ray-primary)]/20 transition group-hover:border-[var(--ray-primary)] group-hover:bg-[var(--ray-primary)] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS CUSTOMIZATION */}
      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ray-highlight)]">
                <span className="h-px w-8 bg-[var(--ray-highlight)]" />
                Beyond the product
              </p>
              <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
                Software that works the way your business does.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[var(--ray-text-muted)]">
                A professional tool should feel like part of your business,
                not an unrelated widget. Choose a ready-made product or
                work with us to adapt the experience around your requirements.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex h-12 items-center gap-3 rounded-lg bg-[var(--ray-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[#1b4650]"
              >
                Discuss your requirements <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="border-t border-[var(--ray-border)]">
              {capabilities.map((item) => (
                <div
                  key={item.number}
                  className="grid gap-5 border-b border-[var(--ray-border)] py-8 sm:grid-cols-[50px_1fr] sm:gap-8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ray-surface)] text-[var(--ray-primary)]">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold tracking-widest text-[var(--ray-highlight)]">
                        {item.number}
                      </span>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--ray-text-muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LICENSING */}
      <section className="bg-[var(--ray-primary)] px-5 py-24 text-white sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ray-accent)]">
                <span className="h-px w-8 bg-[var(--ray-accent)]" />
                Licensing & deployment
              </p>
              <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
                Start with a tool. Make it yours.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-white/60 lg:justify-self-end">
              Explore a tool, license it for commercial use, or work with
              us on a custom implementation. Choose the level of involvement
              your business actually needs.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Explore",
                name: "Public demo",
                text: "Try the available tools directly on Rayasana and understand how they work before making a commercial decision.",
                link: "/tools",
                action: "Explore the tools",
              },
              {
                number: "02",
                title: "Deploy",
                name: "Licensed embed",
                text: "License a product for commercial use and integrate the hosted tool into your own business website.",
                link: "/embed-a-tool",
                action: "Understand embedding",
              },
              {
                number: "03",
                title: "Customize",
                name: "Custom implementation",
                text: "Discuss tailored functionality, custom deployment, branding, and integration with your existing systems.",
                link: "/contact",
                action: "Discuss your project",
              },
            ].map((item, index) => (
              <div
                key={item.number}
                className={`flex min-h-[310px] flex-col justify-between p-7 sm:p-9 ${
                  index === 1 ? "bg-[#1B4146]" : "bg-[#15363D]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[var(--ray-accent)]">
                      {item.number} / {item.title}
                    </span>
                    {index === 1 && <Sparkles size={17} className="text-[var(--ray-accent)]" />}
                  </div>
                  <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.04em]">
                    {item.name}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {item.text}
                  </p>
                </div>
                <Link href={item.link} className="mt-10 inline-flex items-center gap-3 text-xs font-bold text-[var(--ray-accent)] transition hover:gap-5">
                  {item.action} <ArrowUpRight size={15} />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-6 rounded-2xl border border-white/15 bg-white/[0.045] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold">Hosting & maintenance</p>
              <p className="mt-2 max-w-2xl text-xs leading-6 text-white/55">
                Hosted deployments require ongoing infrastructure and
                maintenance. Annual renewal is recommended, with a monthly
                payment option available.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="min-w-[145px] rounded-xl bg-[var(--ray-accent)] px-5 py-4 text-[var(--ray-on-accent)]">
                <p className="text-[9px] font-bold uppercase tracking-widest">Recommended</p>
                <p className="mt-1 text-lg font-semibold">Annual</p>
                <p className="text-[10px] opacity-70">One yearly renewal</p>
              </div>
              <div className="min-w-[145px] rounded-xl border border-white/15 px-5 py-4">
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/45">Alternative</p>
                <p className="mt-1 text-lg font-semibold">Monthly</p>
                <p className="text-[10px] text-white/45">Smaller payments</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-white/45">
              Licensing is shaped around the product, deployment, and agreed usage.
            </p>
            <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ray-accent)] hover:gap-4">
              View licensing details <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ray-highlight)]">
              <span className="h-px w-8 bg-[var(--ray-highlight)]" />
              Common questions
            </p>
            <h2 className="max-w-md font-display text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
              Good decisions start with clarity.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--ray-text-muted)]">
              A few things to know before choosing a Rayasana product.
            </p>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold">
              Have another question? <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="border-t border-[var(--ray-border)]">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group border-b border-[var(--ray-border)] py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-base font-semibold sm:text-lg">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ray-surface)] text-[var(--ray-primary)] transition group-open:rotate-45">
                    <span className="text-xl font-normal">+</span>
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 pr-10 text-sm leading-7 text-[var(--ray-text-muted)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div
          className="relative mx-auto max-w-[1440px] overflow-hidden rounded-2xl border bg-[var(--ray-surface)] px-7 py-12 sm:px-12 sm:py-16 lg:px-16"
          style={{ borderColor: "var(--ray-border)" }}
        >
          <div className="relative grid gap-9 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
                <span className="h-[2px] w-8 bg-[var(--ray-highlight)]" />
                Build with clarity
              </p>
              <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--ray-primary)] sm:text-5xl">
                Find the right tool for your next decision.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--ray-text-muted)]">
                Explore the collection or tell us what your business needs.
                We will help you identify the right product and deployment approach.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:flex-col">
              <Link href="/tools" className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[var(--ray-primary)] px-6 text-sm font-semibold text-white transition hover:opacity-92">
                Explore tools <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg border border-[var(--ray-border)] bg-white px-6 text-sm font-semibold text-[var(--ray-primary)] transition hover:border-[var(--ray-primary)]">
                Business inquiry <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
