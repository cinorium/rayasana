import type { Metadata } from "next";
import { accountStatus, isServing, LIFETIME_DATE } from "@/lib/accounts/status";
import { getAccount } from "@/lib/accounts/store";
import { CONTACT_EMAIL } from "@/lib/leads/submit";

export const metadata: Metadata = { title: "Renew your subscription", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function RenewPage({ searchParams }: { searchParams: Promise<{ client?: string }> }) {
  const { client = "" } = await searchParams;
  const account = await getAccount(client).catch(() => null);
  const subject = encodeURIComponent(`Renewal: ${account?.company ?? client}`);

  return (
    <div className="mx-auto max-w-xl space-y-4 px-4 py-16">
      <h1 className="font-display text-3xl">Manage your subscription</h1>
      {account && (
        <p className="text-sm">
          <b>{account.company}</b>:{" "}
          {isServing(accountStatus(account)) ? "your tool is running." : "your tool is currently switched off."}
          {account.paid_until && account.paid_until !== LIFETIME_DATE && ` Paid until ${account.paid_until}.`}
        </p>
      )}
      <ol className="list-decimal space-y-2 pl-5 text-sm leading-6">
        <li>Email us and we will send an invoice with payment instructions.</li>
        <li>Pay the invoice and reply with the transaction reference.</li>
        <li>We confirm the payment and switch the tool on, usually within one business day. Your website code does not change.</li>
      </ol>
      <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}`} className="inline-block rounded-lg bg-[var(--ray-primary)] px-5 py-3 text-sm font-bold text-white">
        Request an invoice
      </a>
    </div>
  );
}
