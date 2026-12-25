"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { useCart } from "@/context/CartContext";
import { DesktopHeader, type DesktopMenuName } from "./DesktopHeader";
import { MobileBottomNav } from "./MobileBottomNav";
import type { MobilePanelType } from "./MobileMenuPanel";

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<DesktopMenuName>(null);
  const [mobilePanel, setMobilePanel] = useState<MobilePanelType>(null);
  const { summary, setIsOpen } = useCart();

  const closeMenus = () => {
    setOpenMenu(null);
    setMobilePanel(null);
  };

  // Close menus on Escape key
  useEffect(() => {
    if (!openMenu && !mobilePanel) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobilePanel(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu, mobilePanel]);

  const handleToggleMobilePanel = (panel: Exclude<MobilePanelType, null>) => {
    setMobilePanel((prev) => (prev === panel ? null : panel));
  };

  return (
    <>
      <DesktopHeader
        pathname={pathname}
        openMenu={openMenu}
        onOpenMenuChange={setOpenMenu}
        onCloseMenus={closeMenus}
        cartUnits={summary.totalUnits}
        onOpenCart={() => setIsOpen(true)}
      />

      <MobileBottomNav
        pathname={pathname}
        activePanel={mobilePanel}
        cartUnits={summary.totalUnits}
        onTogglePanel={handleToggleMobilePanel}
        onCloseAll={closeMenus}
        onOpenCart={() => setIsOpen(true)}
      />
    </>
  );
}
