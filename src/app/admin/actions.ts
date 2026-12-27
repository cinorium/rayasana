"use server";

import { redirect } from "next/navigation";
import { getProductBySlug } from "@/config/catalog";
import { ESTIMATORS, type EstimatorSlug } from "@/lib/estimators/definitions";
import { requireAdmin, signIn, signOut } from "@/lib/admin/auth";
import { extendPaidUntil, toOrigins } from "@/lib/accounts/status";
import { addPayment, createAccount, getAccount, updateAccount, type ClientAccount } from "@/lib/accounts/store";

const text = (form: FormData, key: string, max = 200) => String(form.get(key) ?? "").trim().slice(0, max);
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export async function loginAction(form: FormData) {
  const ok = await signIn(String(form.get("password") ?? ""));
  redirect(ok ? "/admin" : "/admin/login?error=1");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

export async function saveClientAction(form: FormData) {
  await requireAdmin();
  const id = text(form, "id", 80);
  const back = id ? `/admin/clients/${encodeURIComponent(id)}` : "/admin/clients/new";

  const company = text(form, "company", 80);
  const contact_email = text(form, "contact_email");
  const lead_email = text(form, "lead_email") || contact_email;
  const tool_slug = text(form, "tool_slug", 60);
  const plan = text(form, "plan", 20) as ClientAccount["plan"];
  const domains = toOrigins(text(form, "domains", 500));
  const color = text(form, "brand_color", 7);

  if (!company || !isEmail(contact_email) || !isEmail(lead_email) || !getProductBySlug(tool_slug)) {
    redirect(`${back}?error=${encodeURIComponent("Company, tool and valid emails are required.")}`);
  }
  if (!["monthly", "annual", "lifetime"].includes(plan)) redirect(`${back}?error=${encodeURIComponent("Choose a plan.")}`);
  // Without a domain anyone could copy the embed code onto another website.
  if (domains.length === 0) redirect(`${back}?error=${encodeURIComponent("Enter the client's website, for example acme.com.")}`);

  const pricing: Record<string, number> = {};
  const estimator = ESTIMATORS[tool_slug as EstimatorSlug];
  for (const f of estimator?.fields ?? []) {
    const raw = text(form, `pricing.${f.key}`, 20);
    if (f.group === "Your pricing" && raw && Number.isFinite(Number(raw)) && Number(raw) >= 0) {
      pricing[f.key] = Number(raw);
    }
  }

  const row: Partial<ClientAccount> = {
    company,
    contact_name: text(form, "contact_name", 80),
    contact_email,
    phone: text(form, "phone", 40),
    tool_slug,
    plan,
    price: Math.max(0, Number(text(form, "price", 12)) || 0),
    domains,
    lead_email,
    brand_color: /^#[0-9a-f]{6}$/i.test(color) ? color : "",
    pricing,
    notes: text(form, "notes", 2000),
  };

  if (id) {
    await updateAccount(id, row);
    redirect(`${back}?saved=1`);
  }
  const slug = company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "client";
  const newId = `${slug}-${crypto.randomUUID().slice(0, 8)}`;
  await createAccount({ ...row, id: newId });
  redirect(`/admin/clients/${newId}?saved=1`);
}

export async function recordPaymentAction(form: FormData) {
  await requireAdmin();
  const account = await getAccount(text(form, "id", 80));
  if (!account) redirect("/admin");

  const back = `/admin/clients/${account.id}`;
  const amount = Number(text(form, "amount", 12));
  const period = text(form, "period", 10);
  const months = period === "lifetime" ? "lifetime" : Number(period);
  if (!Number.isFinite(amount) || amount < 0 || !(months === "lifetime" || [1, 3, 6, 12].includes(months))) {
    redirect(`${back}?error=${encodeURIComponent("Enter a valid amount and period.")}`);
  }
  // A stale or double-submitted form must not add a second period.
  if (text(form, "seen_paid_until", 10) !== (account.paid_until ?? "")) {
    redirect(`${back}?error=${encodeURIComponent("This payment was already recorded, or the page was out of date. Check the history below.")}`);
  }

  const covers_until = extendPaidUntil(account.paid_until, months);
  await addPayment({
    client_id: account.id,
    amount,
    method: text(form, "method", 40) || "Bank transfer",
    reference: text(form, "reference", 100),
    covers_until,
  });
  await updateAccount(account.id, { paid_until: covers_until, last_reminder: "" });
  redirect(`${back}?saved=1`);
}

export async function setSuspendedAction(form: FormData) {
  await requireAdmin();
  const id = text(form, "id", 80);
  await updateAccount(id, { suspended: text(form, "suspended") === "true" });
  redirect(`/admin/clients/${encodeURIComponent(id)}?saved=1`);
}
