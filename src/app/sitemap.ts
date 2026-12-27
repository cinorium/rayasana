import type { MetadataRoute } from "next";
import { PRODUCT_CATALOG, INDUSTRY_METADATA } from "@/config/catalog";
import { isPrelaunchMode } from "@/lib/launch";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPrelaunchMode()) {
    return [];
  }

  const base = "https://rayasana.cinorium.com";
  const staticRoutes = [
    "",
    "/tools",
    "/for-professionals",
    "/embed-a-tool",
    "/pricing",
    "/about",
    "/contact",
  ].map((path) => ({ url: `${base}${path}` }));

  const toolRoutes = PRODUCT_CATALOG.map((p) => ({
    url: `${base}/tools/${p.slug}`,
  }));

  const industryRoutes = Object.keys(INDUSTRY_METADATA).map((ind) => ({
    url: `${base}/solutions/${ind}`,
  }));

  return [...staticRoutes, ...toolRoutes, ...industryRoutes];
}
