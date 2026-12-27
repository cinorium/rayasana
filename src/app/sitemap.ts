import type { MetadataRoute } from "next";
import { PRODUCT_CATALOG, INDUSTRY_METADATA } from "@/config/catalog";
import { BLOG_POSTS } from "@/config/blog";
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
    "/terms",
    "/refund-policy",
    "/privacy",
  ].map((path) => ({ url: `${base}${path}` }));

  const toolRoutes = PRODUCT_CATALOG.map((p) => ({
    url: `${base}/tools/${p.slug}`,
  }));

  const industryRoutes = Object.keys(INDUSTRY_METADATA).map((ind) => ({
    url: `${base}/solutions/${ind}`,
  }));

  const blogRoutes = [
    { url: `${base}/blog` },
    ...BLOG_POSTS.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updated })),
  ];

  return [...staticRoutes, ...toolRoutes, ...industryRoutes, ...blogRoutes];
}
