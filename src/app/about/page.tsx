import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Rayasana",
  description:
    "Rayasana is a Cinorium product brand building embeddable estimate calculators for service businesses.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--ray-bg)]">
      <section className="border-b bg-[var(--ray-surface)]" style={{ borderColor: "var(--ray-border)" }}>
        <div className="mx-auto max-w-4xl space-y-4 px-5 py-12 sm:px-6 sm:py-16">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
            <span className="h-[2px] w-7 bg-[var(--ray-highlight)]" />
            A Cinorium Product Brand
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-5xl">
            About Rayasana
          </h1>
          <p className="max-w-2xl text-[15px] leading-7 sm:text-base" style={{ color: "var(--ray-text-muted)" }}>
            Rayasana develops professional digital tools, interactive calculators, and customizable
            estimate tools for businesses, with a focus on international markets. We are a tool
            provider: the businesses that use our tools deliver the services, quotes and advice.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 sm:py-16">
        <section
          className="space-y-6 rounded-xl border p-7 shadow-[var(--ray-shadow-sm)] sm:p-9"
          style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
        >
          <div className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Product Philosophy</h2>
            <p className="text-sm leading-7" style={{ color: "var(--ray-text-muted)" }}>
              We reject disposable single-input web widgets. Every Rayasana product separates
              deterministic calculation logic from client configuration and visual design tokens,
              allowing businesses to license, customize, and embed enterprise-grade tools without
              sacrificing speed, accuracy, or brand integrity.
            </p>
          </div>
          <div className="space-y-2.5 border-t pt-6" style={{ borderColor: "var(--ray-border)" }}>
            <h2 className="font-display text-xl font-semibold text-[var(--ray-primary)]">Parent Company: Cinorium</h2>
            <p className="text-sm leading-7" style={{ color: "var(--ray-text-muted)" }}>
              Rayasana operates as an independent software product brand under{" "}
              <a
                href="https://cinorium.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--ray-primary)] underline underline-offset-4 transition-colors hover:text-[var(--ray-highlight)]"
              >
                Cinorium (cinorium.com)
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
