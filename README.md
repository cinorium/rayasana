# Rayasana — Intelligent Tools. Better Decisions.

**A Cinorium Product Brand** (`rayasana.cinorium.com`)

Rayasana is a modular Next.js App Router platform providing customizable US calculators and B2B/B2B2C decision software across Finance, Property, and Legal industries.

## Tech Stack
- Next.js 16 (App Router)
- React 19 & TypeScript
- Tailwind CSS v4
- Vitest (unit testing)

## Installation & Commands

## Selling workflow

- **Outreach demo link:** `/tools/hvac-estimator?company=Acme%20Heating&color=1d4ed8` shows the demo with the prospect's name and color. Leads typed into a demo come to Rayasana.
- **Add a paying client:** add a preset in `src/config/clients.ts` with `licensed: true`, `allowedDomains` and `leadEmail`, then give them `/embed/<tool>?client=<id>`.
- **Lead delivery:** set Supabase, `CRM_WEBHOOK_URL` or the Resend variables (see `.env.example`). Without one, forms show an error instead of pretending to send.
- **Payments:** manual invoices. Add a gateway in `src/lib/payments`.
