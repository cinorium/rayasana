import Link from "next/link";
import { logoutAction } from "../actions";
import { requireAdmin } from "@/lib/admin/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <nav className="flex flex-wrap items-center justify-between gap-3 text-sm font-bold">
        <div className="flex gap-4">
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/clients/new">Add client</Link>
        </div>
        <form action={logoutAction}>
          <button className="cursor-pointer underline">Sign out</button>
        </form>
      </nav>
      {children}
    </>
  );
}
