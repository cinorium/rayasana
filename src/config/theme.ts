import type { ThemeTokens } from "@/types/platform";

export const RAYASANA_DEFAULT_THEME: ThemeTokens = {
  primary: "#143C43",     // Deep Petrol
  accent: "#4FA89A",      // Sea Green
  highlight: "#F2A27A",   // Warm Coral
  bg: "#F8F1E4",          // Soft White
  surface: "#EFE5D3",     // Pale Mint
  surfaceCard: "#FFFFFF",
  border: "#DDD0B9",
  text: "#143C43",
  textMuted: "#466168",
  onPrimary: "#F8F1E4",
  onAccent: "#0B2228",
  radius: "0.75rem",
  radiusBtn: "0.5rem",
  fontSans: "var(--font-inter), system-ui, -apple-system, sans-serif",
};

export function resolveThemeTokens(overrides?: Partial<ThemeTokens>): ThemeTokens {
  return {
    ...RAYASANA_DEFAULT_THEME,
    ...overrides,
  };
}

export function themeToCssVars(tokens: ThemeTokens): Record<string, string> {
  return {
    "--ray-primary": tokens.primary,
    "--ray-accent": tokens.accent,
    "--ray-highlight": tokens.highlight,
    "--ray-bg": tokens.bg,
    "--ray-surface": tokens.surface,
    "--ray-surface-card": tokens.surfaceCard,
    "--ray-border": tokens.border,
    "--ray-text": tokens.text,
    "--ray-text-muted": tokens.textMuted,
    "--ray-on-primary": tokens.onPrimary,
    "--ray-on-accent": tokens.onAccent,
    "--ray-radius": tokens.radius,
    "--ray-radius-btn": tokens.radiusBtn,
    "--ray-font-sans": tokens.fontSans,
  };
}
