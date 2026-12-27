"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const VISIBLE_MS = 6000;

/** Non-blocking confirmation: the visitor decides whether to open the cart. */
export function CartToast() {
  const { notice, dismissNotice, items, setIsOpen } = useCart();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!notice || paused) return;
    const timer = window.setTimeout(dismissNotice, VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [notice, paused, dismissNotice]);

  return (
    // The live region stays mounted so screen readers announce new messages.
    <div
      role="status"
      aria-live="polite"
      className="no-print pointer-events-none fixed inset-x-3 bottom-[calc(84px+env(safe-area-inset-bottom))] z-[85] sm:left-auto sm:right-5 sm:w-[360px] xl:bottom-5"
    >
      {notice && (
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="pointer-events-auto rounded-2xl border border-[var(--ray-border)] bg-white p-4 shadow-[0_16px_40px_rgba(20,60,67,0.22)]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ray-accent)]" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[var(--ray-primary)]">{notice.message}</p>
              <p className="truncate text-xs text-[var(--ray-text-muted)]">{notice.title}</p>
            </div>
            <button type="button" onClick={dismissNotice} aria-label="Dismiss" className="cursor-pointer rounded p-1 hover:bg-black/5">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={dismissNotice} className="cursor-pointer rounded-lg border border-[var(--ray-border)] py-2 text-xs font-semibold text-[var(--ray-primary)]">
              Keep browsing
            </button>
            <button type="button" onClick={() => setIsOpen(true)} className="cursor-pointer rounded-lg bg-[var(--ray-primary)] py-2 text-xs font-semibold text-[var(--ray-on-primary)]">
              View cart ({items.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
