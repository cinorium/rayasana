/**
 * Server-only data access through Supabase's REST API with the secret key.
 * Kept free of SDK imports so proxy.ts can use it. Never import from a
 * client component.
 */
export interface ClientAccount {
  id: string;
  company: string;
  contact_name: string;
  contact_email: string;
  phone: string;
  tool_slug: string;
  plan: "monthly" | "annual" | "lifetime";
  price: number;
  domains: string[];
  lead_email: string;
  brand_color: string;
  pricing: Record<string, number>;
  paid_until: string | null;
  suspended: boolean;
  last_reminder: string;
  notes: string;
  created_at: string;
}

export interface ClientPayment {
  id: string;
  client_id: string;
  amount: number;
  method: string;
  reference: string;
  covers_until: string;
  created_at: string;
}

export interface Inquiry {
  reference_id: string;
  name: string;
  email: string;
  whatsapp_optional: string | null;
  company: string | null;
  category_or_product: string | null;
  description: string;
  created_at: string;
}

const config = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return url && key ? { url: url.replace(/\/$/, ""), key } : null;
};

export const isStoreConfigured = () => config() !== null;

async function rest<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const c = config();
  if (!c) throw new Error("Database is not configured.");
  const res = await fetch(`${c.url}/rest/v1/${path}`, {
    method: init.method ?? "GET",
    headers: {
      apikey: c.key,
      Authorization: `Bearer ${c.key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Database error ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json() as Promise<T>;
}

const eq = (value: string) => `eq.${encodeURIComponent(value)}`;

export const listAccounts = () => rest<ClientAccount[]>("client_accounts?select=*&order=paid_until.asc.nullsfirst");

export async function getAccount(id: string) {
  if (!/^[a-z0-9-]{3,80}$/.test(id)) return null;
  const rows = await rest<ClientAccount[]>(`client_accounts?id=${eq(id)}&select=*`);
  return rows[0] ?? null;
}

export const createAccount = (row: Partial<ClientAccount>) =>
  rest<ClientAccount[]>("client_accounts", { method: "POST", body: row });

export const updateAccount = (id: string, changes: Partial<ClientAccount>) =>
  rest<ClientAccount[]>(`client_accounts?id=${eq(id)}`, { method: "PATCH", body: changes });

export const listPayments = (clientId: string) =>
  rest<ClientPayment[]>(`client_payments?client_id=${eq(clientId)}&select=*&order=created_at.desc`);

export const addPayment = (row: Partial<ClientPayment>) =>
  rest<ClientPayment[]>("client_payments", { method: "POST", body: row });

export const listInquiries = () => rest<Inquiry[]>("inquiries?select=*&order=created_at.desc&limit=100");

export const addInquiry = (row: Partial<Inquiry>) =>
  rest<Inquiry[]>("inquiries", { method: "POST", body: row });
