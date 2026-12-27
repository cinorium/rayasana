import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { accountStatus, graceEnds, LIFETIME_DATE } from "@/lib/accounts/status";
import { getAccount, listPayments } from "@/lib/accounts/store";
import { recordPaymentAction, setSuspendedAction } from "../../../actions";
import { ClientForm } from "../ClientForm";
import { card, field, primaryButton, StatusBadge } from "../../ui";

export default async function ClientPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireAdmin();
  const account = await getAccount((await params).id);
  if (!account) notFound();
  const payments = await listPayments(account.id);
  const { saved, error } = await searchParams;

  const snippet = `<iframe\n  src="https://rayasana.cinorium.com/embed/${account.tool_slug}?client=${account.id}"\n  title="${account.company.replace(/["<>&]/g, "")} estimate tool"\n  style="width:100%;min-height:900px;border:0"\n  loading="lazy"\n></iframe>`;

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl">{account.company}</h1>
      <p className="flex flex-wrap items-center gap-3 text-sm">
        <StatusBadge status={accountStatus(account)} />
        {account.paid_until === LIFETIME_DATE
          ? "Lifetime license"
          : account.paid_until
            ? `Paid until ${account.paid_until}. Tool stops after ${graceEnds(account.paid_until)}.`
            : "No payment recorded yet."}
      </p>
      {saved && <p role="status" className="text-sm font-semibold text-green-800">Saved.</p>}
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}

      <form action={recordPaymentAction} className={`${card} space-y-3`}>
        <h2 className="font-display text-lg">Record a payment (after the money has arrived)</h2>
        <input type="hidden" name="id" value={account.id} />
        <input type="hidden" name="seen_paid_until" value={account.paid_until ?? ""} />
        <div className="grid gap-3 sm:grid-cols-4">
          <label className="text-sm font-semibold">Amount (USD)<input name="amount" type="number" min="0" step="0.01" required defaultValue={account.price} className={field} /></label>
          <label className="text-sm font-semibold">
            Covers
            <select name="period" className={field} defaultValue={account.plan === "annual" ? "12" : account.plan === "lifetime" ? "lifetime" : "1"}>
              <option value="1">1 month</option>
              <option value="3">3 months</option>
              <option value="6">6 months</option>
              <option value="12">12 months</option>
              <option value="lifetime">Lifetime</option>
            </select>
          </label>
          <label className="text-sm font-semibold">Method<input name="method" placeholder="Bank, Wise, Payoneer" className={field} /></label>
          <label className="text-sm font-semibold">Transaction ID<input name="reference" className={field} /></label>
        </div>
        <button className={primaryButton}>Confirm payment and activate</button>
      </form>

      <section className={card}>
        <h2 className="font-display text-lg">Embed code for the client</h2>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-[var(--ray-primary)] p-3 text-xs text-white">{snippet}</pre>
      </section>

      <ClientForm account={account} tool={account.tool_slug} />

      <section className={card}>
        <h2 className="font-display text-lg">Payment history</h2>
        {payments.length === 0 && <p className="mt-2 text-sm">No payments.</p>}
        <ul className="mt-2 text-sm">
          {payments.map((p) => (
            <li key={p.id} className="border-t border-[var(--ray-border)] py-2">
              {p.created_at.slice(0, 10)} · ${p.amount} · {p.method} {p.reference} · until {p.covers_until === LIFETIME_DATE ? "lifetime" : p.covers_until}
            </li>
          ))}
        </ul>
      </section>

      <form action={setSuspendedAction}>
        <input type="hidden" name="id" value={account.id} />
        <input type="hidden" name="suspended" value={String(!account.suspended)} />
        <button className="cursor-pointer text-sm font-bold text-red-700 underline">
          {account.suspended ? "Turn the tool back on" : "Suspend this tool now"}
        </button>
      </form>
    </div>
  );
}
