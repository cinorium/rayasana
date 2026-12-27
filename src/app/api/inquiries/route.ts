import { NextResponse } from "next/server";
import { findClientById } from "@/config/clients";
import { accountStatus, isServing } from "@/lib/accounts/status";
import { getAccount } from "@/lib/accounts/store";
import { quoteCart, parseCartItems, describeQuote } from "@/config/pricing";
import { deliverLead } from "@/lib/leads/deliver";
import { CONTACT_EMAIL } from "@/lib/leads/submit";
import { getPaymentProvider } from "@/lib/payments";

const text = (value: unknown, max = 200) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = text(body?.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
  }
  const referenceId = `RAY-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
  // Honeypot filled in: accept quietly and drop.
  if (text(body.website)) return NextResponse.json({ referenceId }, { status: 201 });

  const source = text(body.source, 40);
  const company = text(body.company);
  const name = text(body.name) || company;
  if (!name) {
    return NextResponse.json({ error: "Your name or company is required." }, { status: 400 });
  }

  // Prices are always recalculated here; browser totals are never trusted.
  const items = source === "order" ? parseCartItems(body.items) : [];
  if (source === "order" && items.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }
  const quote = source === "order" ? quoteCart(items) : null;
  const clientId = source === "tool-lead" ? text(body.clientId, 80) : "";
  const preset = findClientById(clientId);
  const account = clientId && !preset ? await getAccount(clientId).catch(() => null) : null;
  const notify =
    account && isServing(accountStatus(account)) ? account.lead_email : preset?.licensed ? preset.leadEmail : undefined;

  const subject =
    source === "order"
      ? "New order request"
      : source === "tool-lead"
        ? `Tool lead: ${text(body.tool, 60)}`
        : `Business inquiry: ${text(body.industry, 60) || "General"}`;

  const delivered = await deliverLead({
    referenceId,
    name,
    email,
    phone: text(body.phone, 40),
    company,
    subject,
    body: [quote ? describeQuote(quote) : "", text(body.message, 4000)].filter(Boolean).join("\n\n") || "-",
    notify,
  });

  if (!delivered) {
    return NextResponse.json(
      { error: `We could not receive this online. Please email ${notify ?? CONTACT_EMAIL}.` },
      { status: 503 }
    );
  }

  const checkout = quote
    ? await getPaymentProvider().createCheckout({ referenceId, email, quote })
    : undefined;

  return NextResponse.json({ referenceId, checkout }, { status: 201 });
}
