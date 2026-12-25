"use client";

import React, { useState } from "react";
import { CheckCircle2, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/format";
import { PRICING_TIERS } from "@/config/pricing";

export function CartPanel() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeItem,
    updateQuantity,
    updateItemOptions,
    clearCart,
    summary,
  } = useCart();

  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const oneTimeTiers = PRICING_TIERS.filter((t) => t.billingCycle === "one-time");
  const maintenanceTier = PRICING_TIERS.find((t) => t.id === "ongoing-maintenance");

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "commercial-cart-inquiry",
          company,
          email,
          notes,
          items,
          summary,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit inquiry.");
      setSubmittedRef(data.referenceId);
      clearCart();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 no-print" role="dialog" aria-modal="true" aria-label="Commercial Cart & Inquiry">
      <div
        className="w-full max-w-lg h-full overflow-y-auto shadow-2xl flex flex-col"
        style={{ backgroundColor: "var(--ray-surface-card)", color: "var(--ray-text)" }}
      >
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{ backgroundColor: "var(--ray-surface)", borderColor: "var(--ray-border)" }}
        >
          <div>
            <h2 className="font-bold text-base">Project Scope & Inquiry Cart</h2>
            <p className="text-xs opacity-75">Review licenses, bundles, and implementation options</p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close cart"
            className="p-1.5 rounded hover:bg-black/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 flex-1 space-y-5">
          {submittedRef ? (
            <div
              className="p-5 border space-y-2"
              style={{
                backgroundColor: "var(--ray-surface)",
                borderColor: "var(--ray-accent)",
                borderRadius: "var(--ray-radius)",
              }}
            >
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-5 h-5" style={{ color: "var(--ray-primary)" }} />
                <span>Commercial Inquiry Recorded</span>
              </div>
              <p className="text-sm">
                Reference ID: <code className="font-bold">{submittedRef}</code>
              </p>
              <p className="text-xs opacity-80">
                No payment has been charged. A Rayasana solutions engineer will confirm final
                customizations, contract terms, and payment milestones via email.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="mt-2 text-xs font-semibold underline cursor-pointer"
              >
                Start another configuration
              </button>
            </div>
          ) : items.length === 0 ? (
            <p className="text-sm py-8 text-center opacity-75">
              Your project cart is empty. Add a flagship tool or industry bundle from Pricing or a
              product page.
            </p>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border space-y-3"
                    style={{
                      borderColor: "var(--ray-border)",
                      borderRadius: "var(--ray-radius-btn)",
                      backgroundColor: "var(--ray-bg)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] uppercase font-semibold opacity-70">
                          {item.categoryLabel} · {item.kind === "bundle" ? "Bundle" : "Single Tool"}
                        </span>
                        <h3 className="font-bold text-sm">{item.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="text-red-700 hover:opacity-75 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <label className="space-y-1">
                        <span className="block font-medium">Setup / Customization</span>
                        <select
                          value={item.customizationTierId}
                          onChange={(e) =>
                            updateItemOptions(item.id, { customizationTierId: e.target.value })
                          }
                          className="w-full border px-2 py-1.5 rounded bg-white"
                        >
                          {oneTimeTiers.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name} (+{formatCurrency(t.numericStartingPrice)})
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="space-y-1">
                        <span className="block font-medium">Ongoing Maintenance</span>
                        <select
                          value={item.maintenanceTierId || "none"}
                          onChange={(e) =>
                            updateItemOptions(item.id, {
                              maintenanceTierId: e.target.value === "none" ? null : e.target.value,
                            })
                          }
                          className="w-full border px-2 py-1.5 rounded bg-white"
                        >
                          <option value="none">Self-hosted ($0/mo)</option>
                          {maintenanceTier && (
                            <option value={maintenanceTier.id}>
                              Managed (+{formatCurrency(maintenanceTier.numericStartingPrice)}/mo)
                            </option>
                          )}
                        </select>
                      </label>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1 border-t" style={{ borderColor: "var(--ray-border)" }}>
                      <div className="flex items-center gap-2">
                        <span>Instances:</span>
                        <input
                          type="number"
                          min={1}
                          max={20}
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                          className="w-14 border px-2 py-0.5 rounded bg-white tabular-nums"
                        />
                      </div>
                      <div className="font-semibold tabular-nums">
                        {formatCurrency((item.baseOneTimePrice + item.customizationPrice) * item.quantity)} one-time
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Financial Summary */}
              <div
                className="p-4 border space-y-2 text-sm tabular-nums"
                style={{
                  backgroundColor: "var(--ray-surface)",
                  borderColor: "var(--ray-border)",
                  borderRadius: "var(--ray-radius-btn)",
                }}
              >
                <div className="flex justify-between">
                  <span>One-Time Subtotal</span>
                  <span>{formatCurrency(summary.oneTimeSubtotal)}</span>
                </div>
                {summary.multiItemDiscountAmount > 0 && (
                  <div className="flex justify-between font-medium" style={{ color: "var(--ray-primary)" }}>
                    <span>Multi-Product Discount ({Math.round(summary.multiItemDiscountRate * 100)}%)</span>
                    <span>-{formatCurrency(summary.multiItemDiscountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-base pt-2 border-t" style={{ borderColor: "var(--ray-border)" }}>
                  <span>Estimated One-Time Total</span>
                  <span>{formatCurrency(summary.estimatedOneTimeTotal)}</span>
                </div>
                <div className="flex justify-between text-xs opacity-85">
                  <span>Estimated Recurring Maintenance</span>
                  <span>{formatCurrency(summary.estimatedMonthlyTotal)}/month</span>
                </div>
              </div>

              {/* Non-fake Inquiry Submission Form */}
              <form onSubmit={handleInquirySubmit} className="space-y-3 pt-2 border-t" style={{ borderColor: "var(--ray-border)" }}>
                <h3 className="text-sm font-bold">Request Formal Quote & Deployment Scope</h3>
                <p className="text-xs opacity-75">
                  Payment gateway integration (e.g., Stripe Checkout) is intentionally deferred until
                  scope review; submitting below records an official commercial inquiry.
                </p>
                <input
                  type="text"
                  required
                  placeholder="Company / Firm Name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full border px-3 py-2 text-sm rounded"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border px-3 py-2 text-sm rounded"
                />
                <textarea
                  rows={2}
                  placeholder="Target domain, branding notes, or custom requirements..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full border px-3 py-2 text-sm rounded"
                />
                {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 text-sm font-semibold cursor-pointer hover:opacity-90 disabled:opacity-50"
                  style={{
                    backgroundColor: "var(--ray-primary)",
                    color: "var(--ray-on-primary)",
                    borderRadius: "var(--ray-radius-btn)",
                  }}
                >
                  {submitting ? "Submitting Scope Inquiry..." : "Submit Quote & Licensing Inquiry"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
