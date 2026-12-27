import React from "react";
import { Landscape } from "./Landscape";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Landscape className="absolute inset-0 -z-10 h-full w-full" />
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 sm:pb-36 sm:pt-14">
        <div className="max-w-2xl rounded-2xl border border-white/60 bg-[#FBF7EF]/90 p-6 shadow-[var(--ray-shadow-md)] backdrop-blur sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ray-primary)]">{eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl text-[var(--ray-primary)] sm:text-5xl">{title}</h1>
          <p className="mt-4 text-[15px] leading-7 text-[var(--ray-text-muted)]">{description}</p>
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
