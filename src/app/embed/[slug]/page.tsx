import { notFound } from "next/navigation";
import { getProductBySlug } from "@/config/catalog";
import { getClientConfig } from "@/config/clients";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { EmbedResizeBridge } from "@/components/site/EmbedResizeBridge";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ client?: string }>;
};

export default async function EmbedToolPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { client: clientId } = await searchParams;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const clientConfig = getClientConfig(product.slug, clientId);

  return (
    <div className="p-2 sm:p-4 bg-transparent">
      <EmbedResizeBridge />
      <ToolRenderer slug={product.slug} client={clientConfig} />
    </div>
  );
}
