import type { AccountStatus } from "@/lib/accounts/status";

export const field = "mt-1 w-full rounded-lg border border-[var(--ray-border)] bg-white px-3 py-2 text-sm font-normal";
export const primaryButton = "cursor-pointer rounded-lg bg-[var(--ray-primary)] px-4 py-2.5 text-sm font-bold text-white";
export const card = "rounded-2xl border border-[var(--ray-border)] bg-white p-5";

const STATUS: Record<AccountStatus, [string, string]> = {
  "awaiting-payment": ["Awaiting first payment (tool off)", "#FBEBC2"],
  active: ["Active", "#DCE8DA"],
  "due-soon": ["Due soon", "#FBEBC2"],
  grace: ["Overdue, grace period (tool on)", "#F9E0D2"],
  expired: ["Unpaid (tool off)", "#F5C6C0"],
  suspended: ["Suspended (tool off)", "#F5C6C0"],
};

export function StatusBadge({ status }: { status: AccountStatus }) {
  const [label, color] = STATUS[status];
  return (
    <span className="inline-block rounded-full px-2.5 py-1 text-xs font-bold" style={{ backgroundColor: color }}>
      {label}
    </span>
  );
}

export function SetupNotice({ message }: { message: string }) {
  return (
    <div className={card}>
      <h2 className="font-display text-lg">Database not ready</h2>
      <p className="mt-2 text-sm">{message}</p>
      <p className="mt-2 text-sm">
        Create a Supabase project, run <code>supabase/migrations/0008_client_accounts.sql</code> in its SQL Editor, then add
        <code> NEXT_PUBLIC_SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> in Vercel and redeploy.
      </p>
    </div>
  );
}
