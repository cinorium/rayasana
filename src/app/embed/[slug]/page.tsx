import { notFound } from "next/navigation";
import { getProductBySlug } from "@/config/catalog";
import { findClientById, getClientConfig } from "@/config/clients";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { EmbedResizeBridge } from "@/components/site/EmbedResizeBridge";
import { accountToClientConfig } from "@/lib/accounts/config";
import { accountStatus, isServing } from "@/lib/accounts/status";
import { getAccount } from "@/lib/accounts/store";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ client?: string }>;
};

export const metadata = { title: "Embedded tool", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** What the client's visitors see. It never mentions money or blames the client. */
function Unavailable({ clientId }: { clientId: string }) {
  return (
    <div data-embed className="p-4 text-center">
      <EmbedResizeBridge />
      <p className="text-sm font-semibold">This estimate tool is temporarily unavailable.</p>
      <p className="mt-1 text-sm">Please contact the business directly.</p>
      <a href={`/renew?client=${encodeURIComponent(clientId)}`} target="_blank" rel="noopener" className="mt-3 inline-block text-xs underline">
        Website owner? Manage subscription
      </a>
    </div>
  );
}

export default async function EmbedToolPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { client: clientId } = await searchParams;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  let clientConfig = getClientConfig(product.slug, clientId);

  // Any id that is not a built-in preset must be a paid-up account.
  if (clientId && !findClientById(clientId)) {
    const account = await getAccount(clientId).catch((error) => {
      console.error("Account lookup failed", error);
      return null;
    });
    if (!account || account.tool_slug !== product.slug || !isServing(accountStatus(account))) {
      return <Unavailable clientId={clientId} />;
    }
    clientConfig = accountToClientConfig(account);
  }

  return (
    <div data-embed className="bg-transparent p-2 sm:p-4">
      <EmbedResizeBridge />
      {!clientConfig.licensed && (
        <p className="mb-2 rounded-lg bg-[#102D35] px-3 py-2 text-center text-xs font-semibold text-white">
          Demo preview by Rayasana.{" "}
          <a href="https://rayasana.cinorium.com/pricing" target="_blank" rel="noopener" className="underline">
            License this tool for your website
          </a>
        </p>
      )}
      <ToolRenderer slug={product.slug} client={clientConfig} />
    </div>
  );
}
