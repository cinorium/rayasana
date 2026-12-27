import React from "react";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: [string, string[]][] }) {
  return (
    <article className="mx-auto max-w-3xl space-y-7 px-4 py-12 sm:px-6">
      <header>
        <h1 className="font-display text-3xl text-[var(--ray-primary)] sm:text-4xl">{title}</h1>
        <p className="mt-2 text-xs text-[var(--ray-text-muted)]">Last updated {updated}</p>
      </header>
      {sections.map(([heading, points]) => (
        <section key={heading} className="space-y-2">
          <h2 className="font-display text-xl text-[var(--ray-primary)]">{heading}</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-7">
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </section>
      ))}
      <p className="text-sm">Questions: <a className="underline" href="mailto:hello@cinorium.com">hello@cinorium.com</a></p>
    </article>
  );
}
