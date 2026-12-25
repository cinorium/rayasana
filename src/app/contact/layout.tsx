import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Submit a business or custom implementation inquiry for Rayasana digital tools, commercial licensing, and tailored client integrations.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
