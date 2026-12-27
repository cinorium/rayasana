
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const footerGroups = [
  {
    title: "Products",
    links: [
      { label: "US Mortgage Calculator", href: "/tools/mortgage-calculator" },
      {
        label: "Property Investment Calculator",
        href: "/tools/property-investment-calculator",
      },
      { label: "HVAC Estimator", href: "/tools/hvac-estimator" },
      { label: "Roofing Estimator", href: "/tools/roofing-estimator" },
      { label: "Explore All Tools", href: "/tools" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Home Services", href: "/solutions/home-services" },
      { label: "Finance & FinTech", href: "/solutions/finance" },
      { label: "Property & PropTech", href: "/solutions/property" },
      { label: "Legal & LegalTech", href: "/solutions/legal" },
      { label: "For Professionals", href: "/for-professionals" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Embed a Tool", href: "/embed-a-tool" },
      { label: "Pricing & Bundles", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "About Rayasana", href: "/about" },
      { label: "Business Inquiries", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="no-print mt-auto"
      style={{
        backgroundColor: "var(--ray-primary)",
        color: "var(--ray-on-primary)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_2fr] lg:gap-16">
          {/* Brand Column */}
          <div className="max-w-sm space-y-6">
            <Link href="/" aria-label="Rayasana Home" className="inline-flex">
              <BrandLogo darkSurface variant="symbol" />
            </Link>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight">
                Intelligent Tools.
                <br />
                <span style={{ color: "var(--ray-accent)" }}>
                  Better Decisions.
                </span>
              </h2>

              <p className="max-w-xs text-sm leading-7 text-white/70">
                Rayasana is a product of Cinorium. We build embeddable calculators and
                estimators that businesses add to their own websites. We do not provide
                the underlying services or quotes ourselves.
              </p>
            </div>

            <a
              href="https://cinorium.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-white/75 transition-colors hover:border-white/30 hover:text-white"
            >
              A Cinorium Product Brand
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-3 sm:gap-6">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3
                  className="mb-5 font-display text-xs font-bold uppercase tracking-[0.15em]"
                  style={{ color: "var(--ray-accent)" }}
                >
                  {group.title}
                </h3>

                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 border-t border-white/15 pt-6">
          <div className="flex flex-col gap-4 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} Rayasana. All rights reserved.{" "}
              <Link href="/terms" className="ml-2 underline">Terms</Link>
              <Link href="/refund-policy" className="ml-3 underline">Refunds</Link>
              <Link href="/privacy" className="ml-3 underline">Privacy</Link>
            </p>

            <p className="max-w-xl leading-relaxed md:text-right">
              Calculations are illustrative estimates and do not constitute
              financial, tax, or legal advice.
            </p>
          </div>

          <p className="mt-4 text-[10px] tracking-wide text-white/35">
            rayasana.cinorium.com
          </p>
        </div>
      </div>
    </footer>
  );
}
