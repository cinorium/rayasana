"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [industry, setIndustry] = useState("Finance / FinTech");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; ref?: string; err?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "contact-page", company, email, industry, message }),
    });
    const data = await res.json();
    if (res.ok) {
      setStatus({ ok: true, ref: data.referenceId });
      setCompany("");
      setEmail("");
      setMessage("");
    } else {
      setStatus({ ok: false, err: data.error || "Unable to submit." });
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-5 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3">
        <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">
          <span className="h-[2px] w-7 bg-[var(--ray-highlight)]" />
          Business Inquiry
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--ray-primary)] sm:text-4xl">
          Business &amp; Custom Implementation Inquiries
        </h1>
        <p className="text-sm leading-6" style={{ color: "var(--ray-text-muted)" }}>
          Discuss standard licensing, multi-tool bundles, or custom client integrations for your team.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border p-6 shadow-[var(--ray-shadow-sm)] sm:p-8"
        style={{ backgroundColor: "var(--ray-surface-card)", borderColor: "var(--ray-border)" }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm">
            <span className="block font-semibold text-[var(--ray-primary)]">Company / Firm Name</span>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full rounded-lg border border-[var(--ray-border)] bg-white px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--ray-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ray-accent)]/25"
            />
          </label>
          <label className="space-y-1.5 text-sm">
            <span className="block font-semibold text-[var(--ray-primary)]">Work Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[var(--ray-border)] bg-white px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--ray-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ray-accent)]/25"
            />
          </label>
        </div>

        <label className="block space-y-1.5 text-sm">
          <span className="block font-semibold text-[var(--ray-primary)]">Industry</span>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full rounded-lg border border-[var(--ray-border)] bg-white px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--ray-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ray-accent)]/25"
          >
            <option>Finance / FinTech</option>
            <option>Property / PropTech</option>
            <option>Legal / LegalTech</option>
            <option>Other Professional Services</option>
          </select>
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="block font-semibold text-[var(--ray-primary)]">Project Scope / Requirements</span>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-lg border border-[var(--ray-border)] bg-white px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--ray-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ray-accent)]/25"
          />
        </label>

        {status?.ok && (
          <p className="rounded-lg border border-[var(--ray-accent)] p-3.5 text-sm font-medium text-[var(--ray-primary)]" style={{ backgroundColor: "var(--ray-surface)" }}>
            Inquiry received. Reference ID: <strong>{status.ref}</strong>
          </p>
        )}
        {status?.err && <p className="text-sm font-medium text-red-700">{status.err}</p>}

        <button
          type="submit"
          className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg px-6 text-sm font-bold transition-opacity hover:opacity-92"
          style={{ backgroundColor: "var(--ray-primary)", color: "var(--ray-on-primary)" }}
        >
          Send Business Inquiry
        </button>
      </form>
    </div>
  );
}
