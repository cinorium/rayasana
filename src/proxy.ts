import { NextResponse, type NextRequest } from "next/server";
import { findClientById } from "@/config/clients";

/** Licensed embeds only load on the client's own websites. */
export function proxy(req: NextRequest) {
  const client = findClientById(req.nextUrl.searchParams.get("client"));
  const ancestors =
    client?.licensed && client.allowedDomains?.length
      ? `'self' ${client.allowedDomains.join(" ")}`
      : process.env.EMBED_ALLOWED_ORIGINS || "*";
  const res = NextResponse.next();
  res.headers.set("Content-Security-Policy", `frame-ancestors ${ancestors};`);
  return res;
}

export const config = { matcher: "/embed/:path*" };
