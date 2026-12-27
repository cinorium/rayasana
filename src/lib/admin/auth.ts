import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "ray_admin";
const HOURS = 12;

function password() {
  const value = process.env.ADMIN_PASSWORD ?? "";
  // Refuse weak passwords: the panel stays locked until a long one is set.
  return value.length >= 12 ? value : null;
}

const sign = (expires: string, secret: string) =>
  createHmac("sha256", secret).update(`admin:${expires}`).digest("hex");

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export const isAdminConfigured = () => password() !== null;

export async function signIn(attempt: string) {
  const secret = password();
  if (!secret || !same(attempt, secret)) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return false;
  }
  const expires = String(Date.now() + HOURS * 3_600_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, secret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: HOURS * 3600,
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}

/** Call at the top of every admin page and server action. */
export async function requireAdmin() {
  const secret = password();
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!secret || !signature || !(Number(expires) > Date.now()) || !same(signature, sign(expires, secret))) {
    redirect("/admin/login");
  }
}
