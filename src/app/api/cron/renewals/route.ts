import { NextResponse } from "next/server";
import { accountStatus, graceEnds, LIFETIME_DATE } from "@/lib/accounts/status";
import { listAccounts, updateAccount } from "@/lib/accounts/store";

export const dynamic = "force-dynamic";

/** Daily: one email per stage (due soon, overdue, stopped) for each billing period. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEADS_FROM_EMAIL;
  const admin = process.env.LEADS_NOTIFY_EMAIL;
  if (!key || !from || !admin) return NextResponse.json({ error: "Email is not configured." }, { status: 503 });

  const send = async (to: string, subject: string, text: string) => {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: admin, subject, text }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  };

  let sent = 0;
  for (const a of await listAccounts()) {
    const status = accountStatus(a);
    if (!a.paid_until || a.paid_until === LIFETIME_DATE) continue;
    if (status !== "due-soon" && status !== "grace" && status !== "expired") continue;
    const stamp = `${status}:${a.paid_until}`;
    if (a.last_reminder === stamp) continue;

    const message = {
      "due-soon": `Your subscription is paid until ${a.paid_until}. Please renew before then to avoid interruption.`,
      grace: `Your payment was due on ${a.paid_until}. The tool will switch off after ${graceEnds(a.paid_until)} unless it is renewed.`,
      expired: "Your tool is now switched off because the subscription was not renewed. It restarts as soon as payment is confirmed.",
    }[status];
    const body = `Hello ${a.contact_name || a.company},\n\n${message}\n\nhttps://rayasana.cinorium.com/renew?client=${a.id}\n\nRayasana`;

    // Tell us first, so a follow-up is never lost if the client's email fails.
    const toAdmin = await send(admin, `[${status}] ${a.company}`, `${a.contact_email}\n\n${body}`);
    const toClient = await send(a.contact_email, "Your Rayasana subscription", body);
    if (toAdmin && toClient) await updateAccount(a.id, { last_reminder: stamp });
    if (toClient) sent++;
  }
  return NextResponse.json({ sent });
}
