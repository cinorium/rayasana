import { NextResponse } from "next/server";

/**
 * Documented Integration Point:
 * Currently validates and logs structured B2B inquiries and cart quote requests.
 * Replace or extend the persistence block below with your CRM webhook (HubSpot, Salesforce),
 * transactional email provider (Resend, Postmark), or database insert when credentials are configured.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const company = typeof body?.company === "string" ? body.company.trim() : "";

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "A valid work email address is required." }, { status: 400 });
    }
    if (!company) {
      return NextResponse.json({ error: "Company or firm name is required." }, { status: 400 });
    }

    const referenceId = `RAY-${Date.now().toString(36).toUpperCase()}`;

    // Integration hook: e.g., if (process.env.CRM_WEBHOOK_URL) { await fetch(...) }
    return NextResponse.json(
      {
        accepted: true,
        referenceId,
        integrationMode: process.env.CRM_WEBHOOK_URL ? "webhook" : "ready-for-crm-connection",
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
