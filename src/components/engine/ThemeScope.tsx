import React from "react";
import { resolveThemeTokens, themeToCssVars } from "@/config/theme";
import type { ThemeTokens } from "@/types/platform";

interface ThemeScopeProps {
  theme?: Partial<ThemeTokens>;
  clientId?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Isolates client-specific CSS custom properties to a scoped container
 * so multiple client configurations never bleed into one another.
 */
export function ThemeScope({ theme, clientId, children, className = "" }: ThemeScopeProps) {
  const resolved = resolveThemeTokens(theme);
  const cssVars = themeToCssVars(resolved) as React.CSSProperties;

  return (
    <div
      data-client-scope={clientId || "rayasana-default"}
      style={{
        ...cssVars,
        color: "var(--ray-text)",
        fontFamily: "var(--ray-font-sans)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
