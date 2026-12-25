"use client";

import React, { useMemo, useState } from "react";
import { PRODUCT_CATALOG } from "@/config/catalog";
import { getClientsForProduct } from "@/config/clients";
import type { ProductSlug } from "@/types/platform";

export default function EmbedDocumentationPage() {
  const [toolSlug, setToolSlug] = useState<ProductSlug>("mortgage-calculator");
  const presets = useMemo(() => getClientsForProduct(toolSlug), [toolSlug]);
  const [clientId, setClientId] = useState<string>(presets[0]?.id || "");

  const effectiveClient = presets.some((p) => p.id === clientId)
    ? clientId
    : presets[0]?.id || "";

  const embedUrl = `https://rayasana.cinorium.com/embed/${toolSlug}?client=${effectiveClient}`;
  const iframeSnippet = `<iframe\n  src="${embedUrl}"\n  title="Rayasana Interactive Tool"\n  style="width:100%;min-height:760px;border:0;"\n  loading="lazy"\n></iframe>`;

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3">
        <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
          <span className="h-[2px] w-7 bg-[var(--ray-highlight)]" />
          Integration
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-4xl">
          Embed a Rayasana Tool
        </h1>
        <p className="max-w-2xl text-[15px] leading-7 sm:text-base" style={{ color: "var(--ray-text-muted)" }}>
          Deploy any Rayasana product on your external website via an isolated, responsive iframe
          or license a standalone instance.
        </p>
      </header>

      <section
        className="space-y-6 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)] sm:p-8"
        style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
      >
        <h2 className="font-display text-lg font-semibold text-[var(--ray-primary)]">Interactive Embed Snippet Builder</h2>
        <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <label className="space-y-1.5">
            <span className="block font-semibold text-[var(--ray-primary)]">Select Tool</span>
            <select
              value={toolSlug}
              onChange={(e) => setToolSlug(e.target.value as ProductSlug)}
              className="w-full rounded-lg border border-[var(--ray-border)] bg-white px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--ray-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ray-accent)]/25"
            >
              {PRODUCT_CATALOG.map((p) => (
                <option key={p.slug} value={p.slug}>{p.title}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="block font-semibold text-[var(--ray-primary)]">Select Client Preset</span>
            <select
              value={effectiveClient}
              onChange={(e) => setClientId(e.target.value)}
              className="w-full rounded-lg border border-[var(--ray-border)] bg-white px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--ray-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ray-accent)]/25"
            >
              {presets.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
        </div>

        <pre
          className="overflow-x-auto rounded-lg border p-4 text-xs leading-relaxed"
          style={{ backgroundColor: "var(--ray-primary)", color: "#F5F8F6", borderColor: "var(--ray-primary)" }}
        >
          <code>{iframeSnippet}</code>
        </pre>

        <div className="space-y-1.5 border-t pt-4 text-xs leading-5" style={{ borderColor: "var(--ray-border)", color: "var(--ray-text-muted)" }}>
          <p><strong className="text-[var(--ray-primary)]">Security &amp; Isolation:</strong> Non-embed routes enforce <code>frame-ancestors &apos;self&apos;</code> while <code>/embed/*</code> supports configurable origin allowlisting via <code>EMBED_ALLOWED_ORIGINS</code>.</p>
          <p><strong className="text-[var(--ray-primary)]">Auto-Resize:</strong> Embedded tools emit <code>{`{ type: "rayasana:resize", height }`}</code> via <code>window.parent.postMessage</code>.</p>
        </div>
      </section>
    </div>
  );
}
