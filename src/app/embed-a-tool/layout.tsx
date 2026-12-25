import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Embed a Tool",
  description:
    "Generate responsive iframe embed snippets and configure isolated client presets for Rayasana calculators and decision tools.",
  alternates: { canonical: "/embed-a-tool" },
};

export default function EmbedToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
