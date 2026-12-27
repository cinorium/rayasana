import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/site/JsonLd";
import { BLOG_POSTS, formatPostDate, getPost } from "@/config/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const org = { "@type": "Organization", name: "Rayasana", url: "https://rayasana.cinorium.com" };

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          dateModified: post.updated,
          mainEntityOfPage: `https://rayasana.cinorium.com/blog/${post.slug}`,
          author: org,
          publisher: org,
        }}
      />
      <header className="space-y-3">
        <Link href="/blog" className="text-xs font-semibold underline">Blog</Link>
        <h1 className="font-display text-3xl text-[var(--ray-primary)] sm:text-4xl">{post.title}</h1>
        <p className="text-xs text-[var(--ray-text-muted)]">
          Rayasana team · <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
        </p>
        <p className="text-base leading-8">{post.intro}</p>
      </header>

      {post.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="font-display text-2xl text-[var(--ray-primary)]">{section.heading}</h2>
          {section.paragraphs?.map((p) => <p key={p} className="leading-8">{p}</p>)}
          {section.bullets && (
            <ul className="list-disc space-y-2 pl-5 leading-7">
              {section.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
          {section.table && (
            <div className="overflow-x-auto rounded-xl border border-[var(--ray-border)] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--ray-surface)]">
                  <tr>{section.table.head.map((h) => <th key={h} scope="col" className="p-3">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-[var(--ray-border)]">
                      {row.map((cell) => <td key={cell} className="p-3">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <Link
        href={`/tools/${post.tool.slug}`}
        className="inline-flex items-center gap-2 rounded-lg bg-[var(--ray-primary)] px-5 py-3 text-sm font-bold text-[var(--ray-on-primary)]"
      >
        {post.tool.label} <ArrowRight size={16} />
      </Link>

      <footer className="border-t border-[var(--ray-border)] pt-5 text-sm">
        <h2 className="font-display text-base">Sources</h2>
        <ul className="mt-2 space-y-1">
          {post.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  );
}
