import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { BLOG_POSTS, formatPostDate } from "@/config/blog";

export const metadata: Metadata = {
  title: "Blog: Pricing Guides and Lead Tips",
  description: "Cost guides for home service projects and practical advice for getting more leads from a business website.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div>
      <PageHero eyebrow="Blog" title="Guides and ideas" description="Cost guides with sources, and practical advice for service businesses." />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:px-6 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="rounded-2xl border border-[var(--ray-border)] bg-white p-6 shadow-[var(--ray-shadow-sm)]">
            <time dateTime={post.published} className="text-xs text-[var(--ray-text-muted)]">{formatPostDate(post.published)}</time>
            <h2 className="mt-2 font-display text-xl text-[var(--ray-primary)]">
              <Link href={`/blog/${post.slug}`} className="hover:underline">{post.title}</Link>
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--ray-text-muted)]">{post.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
