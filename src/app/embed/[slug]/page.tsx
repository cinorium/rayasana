import { notFound } from "next/navigation";
import { getProductBySlug } from "@/config/catalog";
import { getClientConfig } from "@/config/clients";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { EmbedResizeBridge } from "@/components/site/EmbedResizeBridge";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ client?: string }>;
};

export const metadata = { title: "Embedded tool", robots: { index: false, follow: false } };

export default async function EmbedToolPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { client: clientId } = await searchParams;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const clientConfig = getClientConfig(product.slug, clientId);

  return (
    <div className="p-2 sm:p-4 bg-transparent">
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
