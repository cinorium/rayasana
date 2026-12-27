import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { GRACE_DAYS } from "@/lib/accounts/status";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using Rayasana estimate tools: advance payment, renewals, suspension and acceptable use.",
  alternates: { canonical: "/terms" },
};

const sections: [string, string[]][] = [
  [
    "Who we are",
    [
      "Rayasana is a product brand of Cinorium, based in Karachi, Pakistan. These terms apply when you order or use a Rayasana tool.",
    ],
  ],
  [
    "Payment comes first",
    [
      "All subscriptions are prepaid. A tool is switched on only after we have received and confirmed payment.",
      "Monthly and yearly plans cover the period shown on your invoice. There is no automatic card charge: we send an invoice and you pay it.",
      "Bank, transfer or currency conversion fees are paid by the buyer unless agreed otherwise.",
    ],
  ],
  [
    "Renewal and suspension",
    [
      "We send a reminder before your paid period ends.",
      `If payment is not received, the tool keeps running for ${GRACE_DAYS} days after the paid-until date and then switches off on your website.`,
      "Visitors see a neutral \"temporarily unavailable\" message. Once payment is confirmed the tool is switched on again with no code change.",
      "We may suspend a tool used unlawfully, resold without permission or used to mislead visitors.",
    ],
  ],
  [
    "Your licence",
    [
      "Your licence covers the tool named on your invoice, on the websites registered to your account.",
      "You may not copy, resell or modify the software, or use your embed code on other websites.",
      "A one-time licence does not expire for that tool and website, as long as these terms are followed and the service is offered.",
    ],
  ],
  [
    "Estimates and your responsibility",
    [
      "Results are estimates produced from the rates and settings you approve. They are not quotes, financial advice or legal advice.",
      "You are responsible for checking your rates, for any disclosures your industry requires and for how you use leads from your website, including privacy law.",
    ],
  ],
  [
    "Availability and liability",
    [
      "We aim to keep tools available but cannot promise uninterrupted service.",
      "To the extent the law allows, our total liability is limited to the amount you paid us in the three months before the claim.",
    ],
  ],
  [
    "Changes and cancellation",
    [
      "You can cancel at any time by emailing us. The tool stays on until the paid period ends.",
      "We will give at least 30 days notice by email before a price change applies to your renewal.",
    ],
  ],
];

export default function TermsPage() {
  return <LegalPage title="Terms of Service" updated="December 27, 2026" sections={sections} />;
}
