import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { GRACE_DAYS } from "@/lib/accounts/status";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information Rayasana collects through its website and tools, and how it is used.",
  alternates: { canonical: "/privacy" },
};

const sections: [string, string[]][] = [
  [
    "What we collect",
    [
      "Details you send through a form or order: name, company, email, phone and your message.",
      "For estimate requests, the values entered in the tool and the result.",
      "For clients: billing details and payment references. We do not collect card numbers.",
      "Your cart is stored in your own browser.",
    ],
  ],
  [
    "How we use it",
    [
      "To reply to you, provide the service, send invoices and renewal reminders, and keep records.",
      "When you submit details through a tool on a client website, they are passed to that business so it can contact you.",
      "We do not sell personal information.",
    ],
  ],
  [
    "Service providers",
    [
      "Our website is hosted by Vercel, data is stored with Supabase and email is sent through Resend.",
    ],
  ],
  [
    "Your choices",
    [
      "Ask us for a copy, correction or deletion of your information by emailing hello@cinorium.com. Some billing records must be kept.",
    ],
  ],
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="December 27, 2026" sections={sections} />;
}
