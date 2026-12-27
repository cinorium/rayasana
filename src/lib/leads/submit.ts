export const CONTACT_EMAIL = "hello@cinorium.com";

export type SubmitResult = { ok: true; referenceId: string } | { ok: false; error: string };

export async function submitInquiry(payload: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok) return { ok: true, referenceId: data.referenceId };
    return { ok: false, error: data.error || `Unable to send. Please email ${CONTACT_EMAIL}.` };
  } catch {
    return { ok: false, error: `Unable to send. Please email ${CONTACT_EMAIL}.` };
  }
}
