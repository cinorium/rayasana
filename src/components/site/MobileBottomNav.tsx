"use client";

import React from "react";
import Link from "next/link";
import { Home, Grid2X2, Layers, Menu, X } from "lucide-react";

import { isRouteActive } from "./header-nav";
import {
  MobileMenuPanel,
  type MobilePanelType,
} from "./MobileMenuPanel";

interface MobileBottomNavProps {
  pathname: string;
  activePanel: MobilePanelType;
  cartUnits: number;
  onTogglePanel: (panel: Exclude<MobilePanelType, null>) => void;
  onCloseAll: () => void;
  onOpenCart: () => void;
}

export function MobileBottomNav({
  pathname,
  activePanel,
  cartUnits,
  onTogglePanel,
  onCloseAll,
  onOpenCart,
}: MobileBottomNavProps) {
  const homeActive = !activePanel && isRouteActive(pathname, "/");
  const toolsActive = !activePanel && isRouteActive(pathname, "/tools");
  const solutionsActive =
    activePanel === "solutions" ||
    (!activePanel && isRouteActive(pathname, "/solutions"));
  const moreActive = activePanel === "more";

  const itemClass = (active: boolean) =>
    `flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
      active
        ? "text-[var(--ray-primary)]"
        : "text-[var(--ray-text-muted)] hover:text-[var(--ray-primary)]"
    }`;

  return (
    <div className="no-print xl:hidden">
      <MobileMenuPanel
        panel={activePanel}
        pathname={pathname}
        cartUnits={cartUnits}
        onClose={onCloseAll}
        onOpenCart={onOpenCart}
      />

      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-[80] grid grid-cols-4 border-t px-2 pt-1.5"
        style={{
          paddingBottom: "max(8px, env(safe-area-inset-bottom))",
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          borderColor: "var(--ray-border)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: "0 -6px 24px rgba(16, 45, 53, 0.06)",
        }}
      >
        <Link href="/" onClick={onCloseAll} className={itemClass(homeActive)}>
          <span
            className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
              homeActive ? "bg-[var(--ray-surface)]" : ""
            }`}
          >
            <Home size={19} strokeWidth={homeActive ? 2.3 : 1.9} />
          </span>
          <span>Home</span>
        </Link>

        <Link
          href="/tools"
          onClick={onCloseAll}
          className={itemClass(toolsActive)}
        >
          <span
            className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
              toolsActive ? "bg-[var(--ray-surface)]" : ""
            }`}
          >
            <Grid2X2 size={19} strokeWidth={toolsActive ? 2.3 : 1.9} />
          </span>
          <span>Tools</span>
        </Link>

        <button
          type="button"
          onClick={() => onTogglePanel("solutions")}
          aria-expanded={activePanel === "solutions"}
          className={`${itemClass(solutionsActive)} cursor-pointer`}
        >
          <span
            className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
              activePanel === "solutions"
                ? "bg-[var(--ray-primary)] text-white"
                : solutionsActive
                  ? "bg-[var(--ray-surface)]"
                  : ""
            }`}
          >
            <Layers size={19} strokeWidth={solutionsActive ? 2.3 : 1.9} />
          </span>
          <span>Solutions</span>
        </button>

        <button
          type="button"
          onClick={() => onTogglePanel("more")}
          aria-expanded={activePanel === "more"}
          className={`${itemClass(moreActive)} cursor-pointer`}
        >
          <span
            className={`relative flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
              moreActive ? "bg-[var(--ray-primary)] text-white" : ""
            }`}
          >
            {moreActive ? (
              <X size={19} strokeWidth={2.3} />
            ) : (
              <Menu size={19} strokeWidth={1.9} />
            )}
            {cartUnits > 0 && !moreActive && (
              <span
                className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white"
                style={{ backgroundColor: "var(--ray-accent)" }}
                aria-hidden="true"
              />
            )}
          </span>
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
