import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask about a calculator for your website, installation help or a custom tool. Contact the Rayasana team.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
