import { PRODUCT_CATALOG } from "@/config/catalog";
import { ESTIMATORS, type EstimatorSlug } from "@/lib/estimators/definitions";
import type { ClientAccount } from "@/lib/accounts/store";
import { saveClientAction } from "../../actions";
import { card, field, primaryButton } from "../ui";

export function ClientForm({ account, tool }: { account?: ClientAccount; tool: string }) {
  const rates = ESTIMATORS[tool as EstimatorSlug]?.fields.filter((f) => f.group === "Your pricing") ?? [];
  const input = (name: string, label: string, value: string | number | undefined, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label key={name} className="text-sm font-semibold">
      {label}
      <input name={name} defaultValue={value} className={field} {...extra} />
    </label>
  );

  return (
    <form action={saveClientAction} className={`${card} space-y-4`}>
      <input type="hidden" name="id" value={account?.id ?? ""} />
      <input type="hidden" name="tool_slug" value={tool} />
      <p className="text-sm">Tool: <b>{PRODUCT_CATALOG.find((p) => p.slug === tool)?.title}</b></p>
      <div className="grid gap-4 sm:grid-cols-2">
        {input("company", "Company name", account?.company, { required: true })}
        {input("contact_name", "Contact person", account?.contact_name)}
        {input("contact_email", "Contact email (invoices, reminders)", account?.contact_email, { required: true, type: "email" })}
        {input("lead_email", "Lead email (blank = contact email)", account?.lead_email, { type: "email" })}
        {input("phone", "Phone", account?.phone)}
        {input("domains", "Client website(s)", account?.domains.join(" "), { required: true, placeholder: "acme.com" })}
        <label className="text-sm font-semibold">
          Plan
          <select name="plan" defaultValue={account?.plan ?? "monthly"} className={field}>
            <option value="monthly">Monthly</option>
            <option value="annual">Yearly</option>
            <option value="lifetime">One-time license</option>
          </select>
        </label>
        {input("price", "Agreed price (USD)", account?.price ?? PRODUCT_CATALOG.find((p) => p.slug === tool)?.monthlyPrice, { type: "number", min: 0, step: "0.01" })}
        {input("brand_color", "Brand color", account?.brand_color, { placeholder: "#1d4ed8", pattern: "#[0-9a-fA-F]{6}" })}
      </div>
      {rates.length > 0 && (
        <fieldset>
          <legend className="text-sm font-bold">Client&apos;s own rates</legend>
          <div className="grid gap-4 sm:grid-cols-3">
            {rates.map((f) => input(`pricing.${f.key}`, f.label, account?.pricing[f.key] ?? Number(f.default), { type: "number", min: 0, step: "any" }))}
          </div>
        </fieldset>
      )}
      <label className="block text-sm font-semibold">
        Private notes
        <textarea name="notes" rows={3} defaultValue={account?.notes} className={field} />
      </label>
      <button className={primaryButton}>Save client</button>
    </form>
  );
}
