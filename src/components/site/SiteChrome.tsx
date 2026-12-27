"use client";

import React from "react";
import { usePathname } from "next/navigation";

/** Hides the site's header, footer and cart inside client embeds and the admin panel. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return pathname.startsWith("/embed/") || pathname === "/admin" || pathname.startsWith("/admin/") ? null : <>{children}</>;
}
