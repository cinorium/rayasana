import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export interface Lead {
  referenceId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  body: string;
  /** Licensed client's inbox; our own inbox is used when absent. */
  notify?: string;
}

async function saveToSupabase(lead: Lead) {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return false;
  const { error } = await createAdminClient().from("inquiries").insert({
    reference_id: lead.referenceId,
    name: lead.name,
    email: lead.email,
    company: lead.company || null,
    whatsapp_optional: lead.phone || null,
    category_or_product: lead.subject,
    description: lead.body,
  });
  if (error) throw new Error(error.message);
  return true;
}

async function postWebhook(lead: Lead) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
  return true;
}

async function sendEmail(lead: Lead) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEADS_FROM_EMAIL;
  const to = lead.notify || process.env.LEADS_NOTIFY_EMAIL;
  if (!key || !from || !to) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email,
      subject: `${lead.subject} [${lead.referenceId}]`,
      text: `Name: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone || "-"}\nCompany: ${lead.company || "-"}\n\n${lead.body}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Email ${res.status}`);
  return true;
}

/** True only when at least one channel actually accepted the lead. */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const results = await Promise.allSettled([saveToSupabase(lead), postWebhook(lead), sendEmail(lead)]);
  for (const r of results) {
    if (r.status === "rejected") console.error("Lead delivery failed", lead.referenceId, r.reason);
  }
  return results.some((r) => r.status === "fulfilled" && r.value);
}
