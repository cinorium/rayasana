import type { ClientConfig, ProductSlug } from "@/types/platform";
import { getClientConfig } from "@/config/clients";
import type { ClientAccount } from "./store";

/** Browser-safe tool configuration: no contact details or internal notes. */
export function accountToClientConfig(account: ClientAccount): ClientConfig {
  const slug = account.tool_slug as ProductSlug;
  const base = getClientConfig(slug);
  return {
    ...base,
    id: account.id,
    name: account.company,
    licensed: true,
    theme: account.brand_color ? { primary: account.brand_color } : {},
    branding: { companyName: account.company, wordmarkText: account.company, showPoweredBy: true },
    cta: { label: "", href: "" },
    defaults: { ...base.defaults, ...account.pricing },
  };
}
