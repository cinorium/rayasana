import { PRODUCT_CATALOG, getProductBySlug } from "@/config/catalog";
import { requireAdmin } from "@/lib/admin/auth";
import { ClientForm } from "../ClientForm";
import { card, field, primaryButton } from "../../ui";

export default async function NewClientPage({ searchParams }: { searchParams: Promise<{ tool?: string; error?: string }> }) {
  await requireAdmin();
  const { tool, error } = await searchParams;
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl">Add client</h1>
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error} Choose the tool again.</p>}
      <form className={`${card} flex flex-wrap items-end gap-3`}>
        <label className="text-sm font-semibold">
          1. Choose the tool
          <select name="tool" defaultValue={tool} className={field}>
            {PRODUCT_CATALOG.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
          </select>
        </label>
        <button className={primaryButton}>Continue</button>
      </form>
      {tool && getProductBySlug(tool) && <ClientForm key={tool} tool={tool} />}
    </div>
  );
}
