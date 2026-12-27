import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATALOG, INDUSTRY_METADATA } from "@/config/catalog";
import { PageHero } from "@/components/site/PageHero";
import { ToolCard } from "@/components/site/ToolCard";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const steps = [
  ["1", "Try the demo", "Open any tool and use it exactly as your customers would."],
  ["2", "Make it yours", "Send us your prices, colors and the email address for leads."],
  ["3", "Go live", "Add one snippet to your website, or ask us to install it."],
];

const faqs = [
  ["Can I try a tool before paying?", "Yes. Every tool has a free demo on this site."],
  ["How do I pay?", "Send an order request from your cart. We email an invoice with payment instructions. There is no online card payment yet."],
  ["Will it work on my website?", "Tools are added with a small iframe snippet, which works on WordPress, Webflow and custom sites that allow embeds."],
  ["Are the sample prices inside the tools real?", "No. Demos use editable sample rates. Your version uses your own."],
];

const primary =
  "inline-flex h-12 items-center gap-2 rounded-lg bg-[var(--ray-primary)] px-6 text-sm font-bold text-[var(--ray-on-primary)] transition hover:opacity-90";
const secondary =
  "inline-flex h-12 items-center gap-2 rounded-lg border border-[var(--ray-border)] bg-white px-6 text-sm font-semibold text-[var(--ray-primary)]";

export default function HomePage() {
  return (
    <div>
      <PageHero
        eyebrow="Rayasana by Cinorium"
        title="Estimate tools that bring you qualified leads."
        description="Put a calculator on your website. Visitors get a price range in seconds, and you get their contact details with the numbers they entered."
      >
        <Link href="/tools" className={primary}>Try the demos <ArrowRight size={16} /></Link>
        <Link href="/pricing" className={secondary}>See pricing</Link>
      </PageHero>

      {Object.values(INDUSTRY_METADATA).map((industry) => {
        const tools = PRODUCT_CATALOG.filter((p) => p.industry === industry.slug);
        return { industry, tools };
      })
        .sort((a, b) => b.tools.length - a.tools.length)
        .map(({ industry, tools }) => (
          <section key={industry.slug} className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-3xl text-[var(--ray-primary)]">{industry.name}</h2>
              <Link href={`/solutions/${industry.slug}`} className="text-sm font-bold text-[var(--ray-primary)] underline underline-offset-4">
                View solution
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool, i) => <ToolCard key={tool.slug} tool={tool} index={i} />)}
            </div>
          </section>
        ))}

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="font-display text-3xl text-[var(--ray-primary)]">How it works</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map(([n, title, text]) => (
            <div key={n} className="rounded-2xl border border-[var(--ray-border)] bg-white p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ray-highlight)] text-sm font-bold text-[var(--ray-primary)]">{n}</span>
              <h3 className="mt-4 font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--ray-text-muted)]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl text-[var(--ray-primary)]">Common questions</h2>
        <div className="mt-6 divide-y divide-[var(--ray-border)] border-y border-[var(--ray-border)]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-5">
              <summary className="cursor-pointer font-display text-lg">{q}</summary>
              <p className="pt-3 text-sm leading-7 text-[var(--ray-text-muted)]">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
