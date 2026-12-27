import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { GRACE_DAYS } from "@/lib/accounts/status";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description: "When Rayasana payments can be refunded, how to cancel and how to request a refund.",
  alternates: { canonical: "/refund-policy" },
};

const sections: [string, string[]][] = [
  [
    "Try before you pay",
    [
      "Every tool has a free demo. Please test it before ordering.",
    ],
  ],
  [
    "When we refund",
    [
      "First payment for a monthly or yearly plan: full refund if you ask within 7 days of activation.",
      "One-time licence: full refund within 7 days of payment if the tool has not been installed on your live website.",
      "Installation fee: refundable until installation work has started.",
      "A duplicate or mistaken payment, or a tool we could not deliver, is refunded in full.",
    ],
  ],
  [
    "When we do not refund",
    [
      "Renewal payments, and partly used months or years.",
      "Suspension caused by breaking the Terms of Service.",
    ],
  ],
  [
    "Cancelling",
    [
      "Email us to cancel. No further invoices are sent, and the tool stays on until the paid period ends.",
    ],
  ],
  [
    "How to request a refund",
    [
      "Email hello@cinorium.com with your company name and payment reference.",
      "We reply within 3 business days. Approved refunds are sent by the original method where possible within 14 days. Transfer fees charged by third parties may not be recoverable.",
    ],
  ],
];

export default function RefundPage() {
  return <LegalPage title="Refund and Cancellation Policy" updated="December 27, 2026" sections={sections} />;
}
