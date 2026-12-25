/**
 * Central environment-controlled launch switch.
 *
 * Fail-closed by design: unless SITE_LAUNCH_MODE is explicitly set to "public",
 * the entire site remains in pre-launch protection mode (noindex, nofollow,
 * noarchive, nosnippet, noimageindex, full robots.txt disallow, empty sitemap).
 *
 * A production build or Vercel deployment alone will NOT expose the site.
 */
export const PRELAUNCH_ROBOTS_DIRECTIVE =
  "noindex, nofollow, noarchive, nosnippet, noimageindex";

export function isPrelaunchMode(): boolean {
  return process.env.SITE_LAUNCH_MODE !== "public";
}

/**
 * Major search engine and AI crawler user-agents explicitly listed in robots.txt
 * during pre-launch mode (in addition to the wildcard "*" rule).
 */
export const PRELAUNCH_DISALLOWED_CRAWLERS: string[] = [
  "*",
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Google
  "Googlebot",
  "Google-Extended",
  "GoogleOther",
  // Microsoft / Bing
  "Bingbot",
  // Anthropic
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Common Crawl / Other AI & Search crawlers
  "CCBot",
  "Bytespider",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
];
