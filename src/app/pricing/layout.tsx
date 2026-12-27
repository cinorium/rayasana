import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing for Estimate Calculators",
  description:
    "Monthly, yearly and one-time pricing for embeddable estimate calculators: HVAC, roofing, solar, mortgage, legal fee and more.",
  alternates: { canonical: "/pricing" },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
