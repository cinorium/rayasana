import type { MetadataRoute } from "next";
import { isPrelaunchMode, PRELAUNCH_DISALLOWED_CRAWLERS } from "@/lib/launch";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (isPrelaunchMode()) {
    return {
      rules: PRELAUNCH_DISALLOWED_CRAWLERS.map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/embed/", "/api/", "/admin", "/renew"],
      },
    ],
    sitemap: "https://rayasana.cinorium.com/sitemap.xml",
  };
}
