"use client";

import Link from "next/link";
import { useState } from "react";
import type { WorkStatus } from "@/content/types";
import { Decode } from "./decode";
import { RiseText } from "./rise-text";
import { SignalField } from "./signal-field";
import { WorkGlyph } from "./work-glyph";

export type HeroEntry = {
  id: string;
  slug: string;
  href: string;
  name: string;
  status: WorkStatus;
  statusLabel: string;
};

// The dot matrix draws the mark of one lab entry. Pointing at or focusing an
// entry in the list below redraws the field as that entry's mark.
export function LabHero({ entries, nextId }: { entries: HeroEntry[]; nextId: string }) {
  const [shown, setShown] = useState(0);
  const entry = entries[shown];

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      <SignalField
        seed={entry.slug}
        status={entry.status}
        className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
      />
      <div className="wrap relative flex min-h-[calc(100svh-6rem)] flex-col justify-between gap-12 pt-14 md:min-h-[calc(100svh-4rem)] md:pt-[clamp(2.5rem,8svh,6rem)]">
        <div className="max-w-[min(56rem,100%)] lg:max-w-[min(56rem,calc(63vw-3.5rem-var(--gutter)))]">
          <p className="meta text-muted">
            <Decode text="Independent AI product & R&D studio, Türkiye" />
          </p>
          <h1 id="hero-title" className="display mt-7 text-[clamp(2.75rem,min(6.9vw,10.2svh),6.5rem)]">
            <RiseText text="ILYNT Labs builds AI products, datasets and systems, and ships them." />
          </h1>
          <p className="prose-lab fade-up mt-8 max-w-lg text-lg" style={{ "--d": "550ms" } as React.CSSProperties}>
            We ship our own products, and build RAG, tool calling and automation systems for organizations.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ "--d": "700ms" } as React.CSSProperties}>
            <Link href="/solutions" className="btn btn-primary">
              Work with us
            </Link>
            <Link href="/lab" className="btn bg-bg/70">
              Browse the lab index
            </Link>
          </div>
        </div>

        <ul
          className="fade-up -mx-[var(--gutter)] grid border-t border-line bg-bg/80 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-3"
          style={{ "--d": "900ms" } as React.CSSProperties}
        >
          {entries.map((e, i) => (
            <li key={e.id} className="border-b border-line sm:border-b-0 sm:border-r">
              <Link
                href={e.href}
                onPointerEnter={() => setShown(i)}
                onFocus={() => setShown(i)}
                className="group flex h-full items-center gap-5 px-[var(--gutter)] py-5 transition-colors hover:bg-raised"
              >
                <WorkGlyph seed={e.slug} status={e.status} className="size-10 shrink-0" />
                <span>
                  <span className="block font-medium group-hover:text-accent">{e.name}</span>
                  <span className="mt-1 flex flex-wrap gap-x-4 text-sm text-muted">
                    <span>{e.id}</span>
                    <span className="status" data-status={e.status}>
                      {e.statusLabel}
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
          {/* Fills the open slot of the last row; left out when the entries already fill it. */}
          {entries.length % 3 !== 0 && (
            <li aria-hidden="true" className="hidden items-center gap-5 px-[var(--gutter)] py-5 text-faint lg:flex">
              <span className="dot-grid size-10 [background-size:8px_8px]" />
              <span>
                <span className="block">Next entry</span>
                <span className="mt-1 block text-sm">{nextId}</span>
              </span>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
