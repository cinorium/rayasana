import Link from "next/link";
import { getProductBySlug } from "@/config/catalog";
import { requireAdmin } from "@/lib/admin/auth";
import { accountStatus, isServing, LIFETIME_DATE } from "@/lib/accounts/status";
import { listAccounts, listInquiries, type ClientAccount, type Inquiry } from "@/lib/accounts/store";
import { card, SetupNotice, StatusBadge } from "./ui";

export default async function AdminDashboard() {
  await requireAdmin();
  let accounts: ClientAccount[];
  let inquiries: Inquiry[];
  try {
    [accounts, inquiries] = await Promise.all([listAccounts(), listInquiries()]);
  } catch (error) {
    return <SetupNotice message={error instanceof Error ? error.message : "Unknown error."} />;
  }

  const serving = accounts.filter((a) => isServing(accountStatus(a)));
  const attention = accounts.filter((a) => ["due-soon", "grace", "expired"].includes(accountStatus(a)));
  const monthly = serving.reduce(
    (sum, a) => sum + (a.plan === "monthly" ? Number(a.price) : a.plan === "annual" ? Number(a.price) / 12 : 0),
    0
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Tools running", String(serving.length)],
          ["Need payment follow-up", String(attention.length)],
          ["Monthly recurring (USD)", `$${monthly.toFixed(0)}`],
        ].map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-xs">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <section className={`${card} overflow-x-auto`}>
        <h2 className="font-display text-lg">Clients</h2>
        {accounts.length === 0 ? (
          <p className="mt-3 text-sm">No clients yet.</p>
        ) : (
          <table className="mt-3 w-full text-left text-sm">
            <thead>
              <tr>{["Company", "Tool", "Plan", "Paid until", "Status"].map((h) => <th key={h} className="py-2 pr-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {accounts.map((a) => (
                <tr key={a.id} className="border-t border-[var(--ray-border)]">
                  <td className="py-2 pr-3 font-semibold"><Link className="underline" href={`/admin/clients/${a.id}`}>{a.company}</Link></td>
                  <td className="py-2 pr-3">{getProductBySlug(a.tool_slug)?.shortName ?? a.tool_slug}</td>
                  <td className="py-2 pr-3">{a.plan} · ${a.price}</td>
                  <td className="py-2 pr-3">{a.paid_until === LIFETIME_DATE ? "Lifetime" : a.paid_until ?? "-"}</td>
                  <td className="py-2"><StatusBadge status={accountStatus(a)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className={card}>
        <h2 className="font-display text-lg">Latest inquiries and orders</h2>
        {inquiries.length === 0 && <p className="mt-3 text-sm">Nothing yet.</p>}
        {inquiries.map((i) => (
          <details key={i.reference_id} className="border-t border-[var(--ray-border)] py-2 text-sm">
            <summary className="cursor-pointer">
              <b>{i.name}</b> · {i.category_or_product} · {i.created_at.slice(0, 10)}
            </summary>
            <p className="mt-2">
              <a className="underline" href={`mailto:${i.email}`}>{i.email}</a> {i.whatsapp_optional} {i.company}
            </p>
            <pre className="mt-2 whitespace-pre-wrap font-sans">{i.description}</pre>
          </details>
        ))}
      </section>
    </div>
  );
}
