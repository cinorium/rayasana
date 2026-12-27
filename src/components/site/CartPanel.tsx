"use client";

import React, { useState } from "react";
import { CheckCircle2, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { INSTALL_PRICE, PLAN_LABELS } from "@/config/pricing";
import { formatCurrency } from "@/lib/format";
import { submitInquiry } from "@/lib/leads/submit";
import type { BillingPlan } from "@/types/platform";

export function CartPanel() {
  const { items, quote, isOpen, setIsOpen, updateItem, removeItem, clearCart } = useCart();
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ ref: string; message: string } | null>(null);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await submitInquiry({ source: "order", company, email, message: notes, items });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setDone({ ref: res.referenceId, message: "We will email you an invoice with payment instructions. Nothing has been charged." });
    clearCart();
  };

  const input = "w-full rounded-lg border border-[var(--ray-border)] bg-white px-3 py-2 text-sm";

  return (
    <div className="no-print fixed inset-0 z-[90] flex justify-end bg-black/40" role="dialog" aria-modal="true" aria-label="Your cart">
      <div className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-[var(--ray-surface-card)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--ray-border)] bg-[var(--ray-surface)] px-5 py-4">
          <h2 className="text-base font-bold">Your cart</h2>
          <button type="button" onClick={() => setIsOpen(false)} aria-label="Close cart" className="cursor-pointer rounded p-1.5 hover:bg-black/5">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 p-5 pb-28">
          {done ? (
            <div className="space-y-2 rounded-xl border border-[var(--ray-accent)] bg-[var(--ray-surface)] p-5">
              <p className="flex items-center gap-2 font-bold"><CheckCircle2 className="h-5 w-5" /> Order request received</p>
              <p className="text-sm">Reference: <code className="font-bold">{done.ref}</code></p>
              <p className="text-xs opacity-80">{done.message}</p>
              <button type="button" onClick={() => setDone(null)} className="cursor-pointer text-xs font-semibold underline">Close message</button>
            </div>
          ) : quote.lines.length === 0 ? (
            <p className="py-8 text-center text-sm opacity-75">Your cart is empty. Add a tool or bundle from the Pricing page.</p>
          ) : (
            <>
              <ul className="space-y-3">
                {quote.lines.map((line) => (
                  <li key={line.id} className="space-y-2 rounded-xl border border-[var(--ray-border)] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-bold">{line.title}</h3>
                      <button type="button" onClick={() => removeItem(line.id)} aria-label={`Remove ${line.title}`} className="cursor-pointer text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <select
                        aria-label={`Plan for ${line.title}`}
                        value={line.billing}
                        onChange={(e) => updateItem(line.id, { billing: e.target.value as BillingPlan })}
                        className={`${input} !w-auto text-xs`}
                      >
                        {Object.entries(PLAN_LABELS).map(([value, label]) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </select>
                      <span className="text-sm font-semibold tabular-nums">{formatCurrency(line.price)}</span>
                    </div>
                    <label className="flex items-start gap-2 text-xs">
                      <input type="checkbox" className="mt-0.5" checked={line.install} onChange={(e) => updateItem(line.id, { install: e.target.checked })} />
                      <span>
                        <span className="font-semibold">Optional: we install it for you (+{formatCurrency(INSTALL_PRICE)} once)</span>
                        <span className="block text-[var(--ray-text-muted)]">
                          Leave unticked to paste our ready-made code into your website yourself, at no extra cost.
                        </span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>

              <dl className="space-y-1.5 rounded-xl bg-[var(--ray-surface)] p-4 text-sm tabular-nums">
                {quote.discountRate > 0 && (
                  <div className="flex justify-between"><dt>Multi-tool discount</dt><dd>{Math.round(quote.discountRate * 100)}%</dd></div>
                )}
                {quote.monthly > 0 && (
                  <div className="flex justify-between font-bold"><dt>Per month</dt><dd>{formatCurrency(quote.monthly)}</dd></div>
                )}
                {quote.annual > 0 && (
                  <div className="flex justify-between font-bold"><dt>Per year</dt><dd>{formatCurrency(quote.annual)}</dd></div>
                )}
                {quote.oneTime > 0 && (
                  <div className="flex justify-between font-bold"><dt>One-time</dt><dd>{formatCurrency(quote.oneTime)}</dd></div>
                )}
              </dl>

              <form onSubmit={onSubmit} className="space-y-3">
                <h3 className="text-sm font-bold">Place your order request</h3>
                <p className="text-xs opacity-75">Payment in advance: we email an invoice, and your tool is switched on after payment is confirmed. By ordering you accept our{" "}
                  <a href="/terms" target="_blank" className="underline">Terms</a> and{" "}
                  <a href="/refund-policy" target="_blank" className="underline">Refund Policy</a>.</p>
                <input required className={input} placeholder="Company name" aria-label="Company name" value={company} onChange={(e) => setCompany(e.target.value)} />
                <input required type="email" className={input} placeholder="Work email" aria-label="Work email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <textarea rows={2} className={input} placeholder="Website address and anything we should know" aria-label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
                {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                <button type="submit" disabled={busy} className="w-full cursor-pointer rounded-lg bg-[var(--ray-primary)] py-2.5 text-sm font-semibold text-[var(--ray-on-primary)] disabled:opacity-50">
                  {busy ? "Sending…" : "Send order request"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
