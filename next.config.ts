import type { NextConfig } from "next";

const isPrelaunch = process.env.SITE_LAUNCH_MODE !== "public";
const prelaunchRobotsHeader = [
  {
    key: "X-Robots-Tag",
    value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },

  async headers() {
    return [
      {
        // All site routes except /embed/* (keeps /embed-a-tool under 'self')
        source: "/((?!embed(?:/|$)).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self';",
          },
          ...(isPrelaunch ? prelaunchRobotsHeader : []),
        ],
      },
      {
        // Embeddable iframe routes
        source: "/embed/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors ${process.env.EMBED_ALLOWED_ORIGINS || "*"};`,
          },
          ...(isPrelaunch ? prelaunchRobotsHeader : []),
        ],
      },
    ];
  },
};

export default nextConfig;
