import type { Metadata } from "next";
import { PRODUCT_CATALOG } from "@/config/catalog";
import { PageHero } from "@/components/site/PageHero";
import { ToolCard } from "@/components/site/ToolCard";

export const metadata: Metadata = {
  title: "Estimate Tools & Calculators",
  description:
    "Embeddable estimators for home services, mortgage, property and legal businesses. Try every demo free.",
  alternates: { canonical: "/tools" },
};

export default function ToolsDirectoryPage() {
  return (
    <div>
      <PageHero
        eyebrow="Product catalog"
        title="All tools"
        description="Open any demo, change the numbers and see what your customers would see."
      />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {PRODUCT_CATALOG.map((tool, i) => <ToolCard key={tool.slug} tool={tool} index={i} />)}
      </div>
    </div>
  );
}
