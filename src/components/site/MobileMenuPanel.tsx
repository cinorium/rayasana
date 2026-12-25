"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShoppingBag, X } from "lucide-react";

import { MOBILE_MORE_LINKS, isRouteActive } from "./header-nav";
import { INDUSTRY_METADATA } from "@/config/catalog";

export type MobilePanelType = "solutions" | "more" | null;

interface MobileMenuPanelProps {
  panel: MobilePanelType;
  pathname: string;
  cartUnits: number;
  onClose: () => void;
  onOpenCart: () => void;
}

export function MobileMenuPanel({
  panel,
  pathname,
  cartUnits,
  onClose,
  onOpenCart,
}: MobileMenuPanelProps) {
  if (!panel) return null;

  const isSolutions = panel === "solutions";
  const heading = isSolutions ? "Explore Solutions" : "More";

  return (
    <>
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation panel"
        onClick={onClose}
        className="fixed inset-0 z-[60] cursor-default bg-[#102D35]/35 backdrop-blur-[2px]"
      />

      {/* Full-width Sheet Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        className="fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-[70] flex max-h-[min(72vh,540px)] flex-col overflow-hidden rounded-2xl border sm:inset-x-4"
        style={{
          backgroundColor: "var(--ray-surface-card)",
          borderColor: "var(--ray-border)",
          boxShadow: "0 20px 50px rgba(16, 45, 53, 0.22)",
        }}
      >
        {/* Panel Header */}
        <div
          className="flex shrink-0 items-center justify-between border-b px-5 py-3.5"
          style={{
            backgroundColor: "var(--ray-bg)",
            borderColor: "var(--ray-border)",
          }}
        >
          <h2 className="font-display text-sm font-bold tracking-tight text-[var(--ray-primary)]">
            {heading}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--ray-text-muted)] transition-colors hover:bg-[var(--ray-surface)] hover:text-[var(--ray-primary)]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {isSolutions ? (
            <ul
              className="divide-y"
              style={{ borderColor: "var(--ray-border)" }}
            >
              {Object.values(INDUSTRY_METADATA).map((industry) => {
                const active = isRouteActive(
                  pathname,
                  `/solutions/${industry.slug}`
                );

                return (
                  <li key={industry.slug}>
                    <Link
                      href={`/solutions/${industry.slug}`}
                      onClick={onClose}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 transition-colors ${
                        active
                          ? "bg-[var(--ray-surface)]/70"
                          : "hover:bg-[var(--ray-bg)]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-display text-[15px] font-semibold text-[var(--ray-primary)]">
                          {industry.name}
                        </div>
                        <div className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[var(--ray-text-muted)]">
                          {industry.headline}
                        </div>
                      </div>
                      <ChevronRight
                        size={17}
                        className="shrink-0 text-[var(--ray-text-muted)]"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul
              className="divide-y"
              style={{ borderColor: "var(--ray-border)" }}
            >
              {MOBILE_MORE_LINKS.map((item) => {
                const active = isRouteActive(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`flex w-full items-center justify-between px-5 py-3.5 text-[15px] font-medium transition-colors ${
                        active
                          ? "bg-[var(--ray-surface)]/70 font-semibold text-[var(--ray-primary)]"
                          : "text-[var(--ray-primary)] hover:bg-[var(--ray-bg)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        size={16}
                        className="shrink-0 text-[var(--ray-text-muted)]"
                      />
                    </Link>
                  </li>
                );
              })}

              {/* Cart Row */}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-left text-[15px] font-medium text-[var(--ray-primary)] transition-colors hover:bg-[var(--ray-bg)]"
                >
                  <span className="inline-flex items-center gap-3">
                    <ShoppingBag size={18} className="text-[var(--ray-primary)]" />
                    <span>Cart</span>
                  </span>
                  <span
                    className="flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-bold tabular-nums"
                    style={{
                      backgroundColor:
                        cartUnits > 0
                          ? "var(--ray-accent)"
                          : "var(--ray-surface)",
                      color:
                        cartUnits > 0
                          ? "var(--ray-on-accent)"
                          : "var(--ray-primary)",
                    }}
                  >
                    {cartUnits}
                  </span>
                </button>
              </li>
            </ul>
          )}
        </div>

        {/* Distinct Bottom CTA for More Panel */}
        {!isSolutions && (
          <div
            className="shrink-0 border-t p-4"
            style={{
              backgroundColor: "var(--ray-bg)",
              borderColor: "var(--ray-border)",
            }}
          >
            <Link
              href="/contact"
              onClick={onClose}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-opacity hover:opacity-92"
              style={{
                backgroundColor: "var(--ray-primary)",
                color: "var(--ray-on-primary)",
              }}
            >
              <span>Business Inquiry</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
