export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export const DESKTOP_PRIMARY_LINKS: NavLinkItem[] = [
  { label: "Professionals", href: "/for-professionals" },
  { label: "Embed", href: "/embed-a-tool" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const MOBILE_MORE_LINKS: NavLinkItem[] = [
  { label: "For Professionals", href: "/for-professionals" },
  { label: "Embed a Tool", href: "/embed-a-tool" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
