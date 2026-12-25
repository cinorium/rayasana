"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ShoppingBag } from "lucide-react";

import { BrandLogo } from "./BrandLogo";
import { DESKTOP_PRIMARY_LINKS, isRouteActive } from "./header-nav";
import { PRODUCT_CATALOG, INDUSTRY_METADATA } from "@/config/catalog";

export type DesktopMenuName = "tools" | "solutions" | null;

interface DesktopHeaderProps {
  pathname: string;
  openMenu: DesktopMenuName;
  onOpenMenuChange: (menu: DesktopMenuName) => void;
  onCloseMenus: () => void;
  cartUnits: number;
  onOpenCart: () => void;
}

export function DesktopHeader({
  pathname,
  openMenu,
  onOpenMenuChange,
  onCloseMenus,
  cartUnits,
  onOpenCart,
}: DesktopHeaderProps) {
  const navLinkClass = (active: boolean) =>
    `rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
      active
        ? "bg-[var(--ray-surface)] text-[var(--ray-primary)]"
        : "text-[var(--ray-text)] hover:bg-[var(--ray-surface)]/75 hover:text-[var(--ray-primary)]"
    }`;

  const dropdownLinkClass =
    "block rounded-lg px-3 py-2.5 transition-colors hover:bg-[var(--ray-bg)]";

  const toolsActive = isRouteActive(pathname, "/tools");
  const solutionsActive = isRouteActive(pathname, "/solutions");

  return (
    <header className="sticky top-0 z-50 no-print hidden px-3 pt-3 sm:px-5 xl:block">
      <div
        className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 rounded-xl border px-5"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          borderColor: "var(--ray-border)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: "0 4px 20px rgba(16, 45, 53, 0.06)",
        }}
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={onCloseMenus}
          className="shrink-0"
          aria-label="Rayasana Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          <Link
            href="/"
            onClick={onCloseMenus}
            className={navLinkClass(isRouteActive(pathname, "/"))}
          >
            Home
          </Link>

          {/* Tools Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => onOpenMenuChange("tools")}
            onMouseLeave={() => onOpenMenuChange(null)}
          >
            <button
              type="button"
              onClick={() =>
                onOpenMenuChange(openMenu === "tools" ? null : "tools")
              }
              aria-expanded={openMenu === "tools"}
              aria-haspopup="true"
              className={`${navLinkClass(toolsActive || openMenu === "tools")} inline-flex cursor-pointer items-center gap-1.5`}
            >
              Tools
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === "tools" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "tools" && (
              <div className="absolute left-0 top-full z-50 w-[320px] pt-2.5">
                <div
                  className="rounded-xl border p-2"
                  style={{
                    backgroundColor: "var(--ray-surface-card)",
                    borderColor: "var(--ray-border)",
                    boxShadow: "0 14px 36px rgba(16, 45, 53, 0.12)",
                  }}
                >
                  <Link
                    href="/tools"
                    onClick={onCloseMenus}
                    className="mb-1 flex items-center justify-between rounded-lg bg-[var(--ray-bg)] px-3 py-3 transition-colors hover:bg-[var(--ray-surface)]"
                  >
                    <div>
                      <div className="font-display text-sm font-semibold text-[var(--ray-primary)]">
                        Explore All Tools
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--ray-text-muted)]">
                        Browse the full software catalog
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--ray-primary)]" />
                  </Link>

                  <div
                    className="my-1.5 border-t"
                    style={{ borderColor: "var(--ray-border)" }}
                  />

                  <div className="space-y-0.5">
                    {PRODUCT_CATALOG.map((tool) => (
                      <Link
                        key={tool.slug}
                        href={`/tools/${tool.slug}`}
                        onClick={onCloseMenus}
                        className={dropdownLinkClass}
                      >
                        <div className="text-sm font-semibold text-[var(--ray-primary)]">
                          {tool.shortName}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--ray-text-muted)]">
                          {tool.industryLabel}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => onOpenMenuChange("solutions")}
            onMouseLeave={() => onOpenMenuChange(null)}
          >
            <button
              type="button"
              onClick={() =>
                onOpenMenuChange(openMenu === "solutions" ? null : "solutions")
              }
              aria-expanded={openMenu === "solutions"}
              aria-haspopup="true"
              className={`${navLinkClass(solutionsActive || openMenu === "solutions")} inline-flex cursor-pointer items-center gap-1.5`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "solutions" && (
              <div className="absolute left-0 top-full z-50 w-[300px] pt-2.5">
                <div
                  className="rounded-xl border p-2"
                  style={{
                    backgroundColor: "var(--ray-surface-card)",
                    borderColor: "var(--ray-border)",
                    boxShadow: "0 14px 36px rgba(16, 45, 53, 0.12)",
                  }}
                >
                  <div className="space-y-0.5">
                    {Object.values(INDUSTRY_METADATA).map((industry) => (
                      <Link
                        key={industry.slug}
                        href={`/solutions/${industry.slug}`}
                        onClick={onCloseMenus}
                        className={dropdownLinkClass}
                      >
                        <div className="text-sm font-semibold text-[var(--ray-primary)]">
                          {industry.name}
                        </div>
                        <div className="mt-0.5 text-xs leading-relaxed text-[var(--ray-text-muted)]">
                          {industry.headline}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {DESKTOP_PRIMARY_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMenus}
              className={navLinkClass(isRouteActive(pathname, item.href))}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open inquiry cart${
              cartUnits > 0 ? `, ${cartUnits} items` : ""
            }`}
            className="relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border bg-white px-3.5 text-sm font-semibold transition-colors hover:bg-[var(--ray-surface)]"
            style={{
              borderColor: "var(--ray-border)",
              color: "var(--ray-primary)",
            }}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>

            {cartUnits > 0 && (
              <span
                className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums"
                style={{
                  backgroundColor: "var(--ray-accent)",
                  color: "var(--ray-on-accent)",
                }}
              >
                {cartUnits}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            onClick={onCloseMenus}
            className="hidden h-10 items-center gap-2 rounded-lg px-4 text-xs font-bold transition-all hover:opacity-92 sm:inline-flex"
            style={{
              backgroundColor: "var(--ray-primary)",
              color: "var(--ray-on-primary)",
            }}
          >
            Business Inquiry
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
