"use client";

import React, { useState } from "react";
import type { ClientConfig, ProductSlug } from "@/types/platform";
import { submitInquiry } from "@/lib/leads/submit";

export function LeadCapture({
  tool,
  client,
  summary,
}: {
  tool: ProductSlug;
  client: ClientConfig;
  summary?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await submitInquiry({
      source: "tool-lead",
      tool,
      clientId: client.id,
      name,
      email,
      phone,
      message: summary,
      website,
    });
    setBusy(false);
    if (res.ok) setDone(true);
    else setError(res.error);
  };

  const input =
    "w-full rounded-lg border border-[var(--ray-border)] bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ray-accent)]";

  // Demos only preview the form: Rayasana supplies tools and does not quote jobs.
  if (!client.licensed) {
    const company = client.branding.companyName;
    const business = !company || company.startsWith("Rayasana") ? "your business" : company;
    return (
      <div
        className="no-print mt-4 space-y-3 border border-dashed p-5"
        style={{ borderColor: "var(--ray-border)", borderRadius: "var(--ray-radius)" }}
      >
        <p className="text-xs font-bold uppercase tracking-wide">Lead form preview</p>
        <p className="text-sm font-semibold">Want {business} to confirm this estimate?</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" aria-hidden="true">
          {["Your name", "Email", "Phone (optional)"].map((label) => (
            <input key={label} className={input} placeholder={label} disabled />
          ))}
        </div>
        <p className="text-sm">
          On your website, visitors use this form to send their details and estimate to you.
        </p>
        <a
          href="/pricing"
          target="_blank"
          rel="noopener"
          className="inline-block px-5 py-2.5 text-sm font-semibold"
          style={{ backgroundColor: "var(--ray-primary)", color: "var(--ray-on-primary)", borderRadius: "var(--ray-radius-btn)" }}
        >
          Get this tool for your website
        </a>
      </div>
    );
  }

  return (
    <div
      className="no-print mt-4 border p-5"
      style={{
        backgroundColor: "var(--ray-surface-card)",
        borderColor: "var(--ray-border)",
        borderRadius: "var(--ray-radius)",
      }}
    >
      {done ? (
        <p role="status" className="text-sm font-semibold">
          Thank you. {client.branding.companyName} has your details and will be in touch.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <p className="text-sm font-semibold">Want {client.branding.companyName} to confirm this estimate?</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input className={input} required placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className={input} required type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className={input} type="tel" placeholder="Phone (optional)" aria-label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          {/* Honeypot: people never see this field. */}
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={website} onChange={(e) => setWebsite(e.target.value)} />
          {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="cursor-pointer px-5 py-2.5 text-sm font-semibold disabled:opacity-50"
            style={{ backgroundColor: "var(--ray-primary)", color: "var(--ray-on-primary)", borderRadius: "var(--ray-radius-btn)" }}
          >
            {busy ? "Sending…" : "Send my details"}
          </button>
        </form>
      )}
    </div>
  );
}
