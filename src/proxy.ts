import { NextResponse, type NextRequest } from "next/server";
import { findClientById } from "@/config/clients";
import { getAccount } from "@/lib/accounts/store";

/** Licensed embeds only load on the client's own websites. */
export async function proxy(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("client") ?? "";
  const preset = findClientById(id);
  let domains = preset?.licensed ? preset.allowedDomains : undefined;
  if (id && !preset) {
    domains = (await getAccount(id).catch(() => null))?.domains;
  }
  const ancestors = domains?.length ? `'self' ${domains.join(" ")}` : process.env.EMBED_ALLOWED_ORIGINS || "*";
  const res = NextResponse.next();
  res.headers.set("Content-Security-Policy", `frame-ancestors ${ancestors};`);
  return res;
}

export const config = { matcher: "/embed/:path*" };
