import { loginAction } from "../actions";
import { isAdminConfigured } from "@/lib/admin/auth";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <form action={loginAction} className="mx-auto max-w-sm space-y-4 rounded-2xl border border-[var(--ray-border)] bg-white p-6">
      <h1 className="font-display text-2xl">Admin sign in</h1>
      {!isAdminConfigured() && (
        <p className="text-sm text-red-700">Set ADMIN_PASSWORD (at least 12 characters) in Vercel, then redeploy.</p>
      )}
      <label className="block text-sm font-semibold">
        Password
        <input name="password" type="password" required autoComplete="current-password" className="mt-1 w-full rounded-lg border border-[var(--ray-border)] px-3 py-2" />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">Wrong password.</p>}
      <button className="w-full cursor-pointer rounded-lg bg-[var(--ray-primary)] py-2.5 text-sm font-bold text-white">Sign in</button>
    </form>
  );
}
