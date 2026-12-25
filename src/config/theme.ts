import type { ThemeTokens } from "@/types/platform";

export const RAYASANA_DEFAULT_THEME: ThemeTokens = {
  primary: "#102D35",     // Deep Petrol
  accent: "#35C6A3",      // Sea Green
  highlight: "#FF9678",   // Warm Coral
  bg: "#F5F8F6",          // Soft White
  surface: "#DDEBE6",     // Pale Mint
  surfaceCard: "#FFFFFF",
  border: "#C5D8D1",
  text: "#102D35",
  textMuted: "#466168",
  onPrimary: "#F5F8F6",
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
