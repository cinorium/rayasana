import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add a Calculator to Your Website",
  description:
    "Add a Rayasana calculator to WordPress, Webflow or a custom website with one iframe snippet.",
  alternates: { canonical: "/embed-a-tool" },
};

export default function EmbedToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
