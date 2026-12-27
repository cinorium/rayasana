"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Printer, RotateCcw } from "lucide-react";
import type { ClientConfig } from "@/types/platform";

interface ProductShellProps {
  client: ClientConfig;
  title: string;
  subtitle: string;
  onReset: () => void;
  disclaimer: string;
  inputsPanel: React.ReactNode;
  resultsPanel: React.ReactNode;
  secondaryPanel?: React.ReactNode;
}

export function ProductShell({
  client,
  title,
  subtitle,
  onReset,
  disclaimer,
  inputsPanel,
  resultsPanel,
  secondaryPanel,
}: ProductShellProps) {
  const isStacked = client.features.resultsLayout === "stacked";

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <section
      className="border shadow-sm overflow-hidden print-card"
      style={{
        backgroundColor: "var(--ray-surface-card)",
        borderColor: "var(--ray-border)",
        borderRadius: "var(--ray-radius)",
      }}
    >
      {/* Client Branded Header */}
      <header
        className="px-5 py-4 border-b flex flex-wrap items-center justify-between gap-4"
        style={{
          backgroundColor: "var(--ray-surface)",
          borderColor: "var(--ray-border)",
        }}
      >
        <div className="flex items-center gap-3">
          {client.branding.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={client.branding.logoUrl}
              alt={client.branding.logoAlt || client.branding.companyName}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <div
              className="px-2.5 py-1 text-xs font-bold tracking-wide uppercase border"
              style={{
                backgroundColor: "var(--ray-primary)",
                color: "var(--ray-on-primary)",
                borderColor: "var(--ray-primary)",
                borderRadius: "var(--ray-radius-btn)",
              }}
            >
              {client.branding.wordmarkText || client.branding.companyName}
            </div>
          )}
          <div>
            <h2 className="text-lg font-bold leading-tight" style={{ color: "var(--ray-text)" }}>
              {title}
            </h2>
            <p className="text-xs" style={{ color: "var(--ray-text-muted)" }}>
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border hover:opacity-85 transition cursor-pointer"
            style={{
              backgroundColor: "var(--ray-surface-card)",
              borderColor: "var(--ray-border)",
              color: "var(--ray-text)",
              borderRadius: "var(--ray-radius-btn)",
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          {client.features.enablePrintReport !== false && (
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold hover:opacity-90 transition cursor-pointer"
              style={{
                backgroundColor: "var(--ray-primary)",
                color: "var(--ray-on-primary)",
                borderRadius: "var(--ray-radius-btn)",
              }}
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
          )}
        </div>
      </header>

      {/* Main Calculator Grid */}
      <div
        className={`p-5 sm:p-6 grid gap-6 ${
          isStacked ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
        }`}
      >
        <div className={isStacked ? "" : "lg:col-span-5"}>{inputsPanel}</div>
        <div className={isStacked ? "" : "lg:col-span-7 space-y-6"}>{resultsPanel}</div>
      </div>

      {/* Optional Amortization / Comparison / Schedule Panel */}
      {secondaryPanel && (
        <div className="px-5 sm:px-6 pb-6 border-t pt-6" style={{ borderColor: "var(--ray-border)" }}>
          {secondaryPanel}
        </div>
      )}

      {/* Configurable Client CTA */}
      <div
        className="px-5 py-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print"
        style={{
          backgroundColor: "var(--ray-bg)",
          borderColor: "var(--ray-border)",
        }}
      >
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--ray-text)" }}>
            {client.cta.description || `Continue with ${client.branding.companyName}`}
          </p>
          {client.branding.showPoweredBy && (
            <p className="text-[11px] mt-0.5" style={{ color: "var(--ray-text-muted)" }}>
              Powered by Rayasana Digital Tools (A Cinorium Product Brand)
            </p>
          )}
        </div>
        {client.cta.href && (
        <Link
          href={client.cta.href}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold shrink-0 transition hover:opacity-90"
          style={{
            backgroundColor:
              client.cta.variant === "primary" ? "var(--ray-primary)" : "var(--ray-accent)",
            color:
              client.cta.variant === "primary" ? "var(--ray-on-primary)" : "var(--ray-on-accent)",
            borderRadius: "var(--ray-radius-btn)",
          }}
        >
          <span>{client.cta.label}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        )}
      </div>

      {/* Mandatory Estimate Disclosure */}
      <footer
        className="px-5 py-3 border-t text-[11px] leading-relaxed"
        style={{
          backgroundColor: "var(--ray-surface-card)",
          borderColor: "var(--ray-border)",
          color: "var(--ray-text-muted)",
        }}
      >
        <p>{client.disclaimerOverride || disclaimer}</p>
        {client.branding.reportFooterNote && (
          <p className="mt-1 font-medium">{client.branding.reportFooterNote}</p>
        )}
      </footer>
    </section>
  );
}
