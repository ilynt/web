import Link from "next/link";
import { BriefingAnatomy } from "@/components/briefing-anatomy";
import { LabHero } from "@/components/lab-hero";
import { JsonLd } from "@/components/json-ld";
import { PageShell } from "@/components/page-shell";
import { SectionHead } from "@/components/section-head";
import { WorkIndex } from "@/components/work-index";
import { services, supporters } from "@/content/services";
import { areas, founder, site } from "@/content/site";
import { getWork, nextWorkId, statusLabel, workPath, works } from "@/content/works";
import { toIndexRows } from "@/lib/index-rows";
import { graph, workLd } from "@/lib/seo";

export default function HomePage() {
  const radar = getWork("radar")!;
  const releaseFacts = radar.facts.filter((f) => ["Delivery", "Language", "Price", "Sources"].includes(f.label));

  return (
    <PageShell>
      <JsonLd data={graph(...works.map(workLd))} />

      <LabHero
        nextId={nextWorkId()}
        entries={works.map((w) => ({
          id: w.id,
          slug: w.slug,
          href: workPath(w),
          name: w.name,
          status: w.status,
          statusLabel: statusLabel[w.status],
        }))}
      />

      {/* Latest release: the product itself, details live on the product page */}
      <section aria-labelledby="release-title" className="border-b border-line">
        <div className="wrap grid gap-14 py-20 md:grid-cols-12 md:gap-8 md:py-32">
          <div className="md:col-span-7">
            <h2 id="release-title" className="display text-[clamp(4rem,13vw,12rem)]">
              {radar.name}
            </h2>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted">
              <span className="status live-dot" data-status={radar.status}>
                {statusLabel[radar.status]}
              </span>
              {radar.fullName && <span lang={radar.inLanguage}>{radar.fullName}</span>}
            </p>
            <p className="mt-8 max-w-xl text-2xl leading-snug tracking-tight md:text-3xl">{radar.tagline}</p>
            <p className="prose-lab mt-6 max-w-xl">{radar.rationale}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={radar.links[0].href} className="btn btn-primary">
                {radar.links[0].label}
              </a>
              <Link href={workPath(radar)} className="btn">
                How Radar works
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 md:pt-6 lg:col-span-4 lg:col-start-9">
            <BriefingAnatomy />
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:col-span-12 md:grid-cols-4">
            {releaseFacts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-faint">{f.label}</dt>
                <dd className="mt-1 text-lg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Lab index */}
      <section id="work" aria-labelledby="work-title" className="wrap scroll-mt-20 pt-24 md:pt-36">
        <SectionHead id="work-title" title="The lab index">
          <p>Everything ILYNT Labs builds gets the next number, and keeps it from research to release.</p>
        </SectionHead>
        <div className="mt-14">
          <WorkIndex rows={toIndexRows(works)} nextId={nextWorkId()} />
        </div>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-title" className="wrap pt-32 md:pt-44">
        <SectionHead id="solutions-title" title="The same engineering, built for your data">
          <p>We build these systems for organizations, starting from the pipelines behind our own products.</p>
        </SectionHead>
        <ol className="mt-16 border-t border-line">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/solutions/${s.slug}`}
                className="group grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
              >
                <span className="meta text-faint md:col-span-1">S{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-accent md:col-span-4 md:text-3xl">
                  {s.name}
                </h3>
                <p className="text-muted md:col-span-6">{s.tagline}</p>
                <span
                  className="meta text-muted transition-transform group-hover:translate-x-1 md:col-span-1 md:text-right"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-8">
          <Link href="/contact?topic=enterprise-rag" className="link">
            Discuss a RAG project
          </Link>
        </p>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-title" className="wrap pt-28 md:pt-40">
        <SectionHead id="areas-title" title="What we work on" />
        <dl className="mt-14 grid gap-x-12 md:grid-cols-2">
          {areas.map((area) => (
            <div key={area.id} className="border-t border-line py-6">
              <dt className="text-xl font-medium tracking-tight">{area.name}</dt>
              <dd className="mt-2 max-w-md text-muted">{area.definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Programs — plain text, no logos. One quiet line until there are more than three. */}
      {supporters.length > 0 && supporters.length <= 3 && (
        <section aria-labelledby="programs-title" className="wrap pt-24 md:pt-32">
          <div className="flex flex-wrap items-baseline gap-x-10 gap-y-3 border-y border-line py-5">
            <h2 id="programs-title" className="meta text-faint">
              Programs
            </h2>
            <ul className="flex flex-wrap gap-x-10 gap-y-2">
              {supporters.map((s) => (
                <li key={s.name}>
                  <a href={s.href} className="group inline-flex items-baseline gap-3 py-1">
                    <span className="group-hover:text-accent">{s.name}</span>
                    <span className="meta text-faint">{s.relation}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {supporters.length > 3 && (
        <section aria-labelledby="supporters-title" className="wrap pt-32 md:pt-44">
          <SectionHead id="supporters-title" title="Programs and platforms behind the lab" />
          <ul className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8">
            {supporters.map((s) => (
              <li key={s.name}>
                <a href={s.href} className="group flex items-baseline gap-3 py-1">
                  <span className="text-lg group-hover:text-accent">{s.name}</span>
                  <span className="meta text-faint">{s.relation}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* People + contact */}
      <section aria-labelledby="people-title" className="wrap pt-32 md:pt-44">
        <div className="grid gap-12 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="people-title" className="text-muted">
              Behind the work
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-2xl font-medium tracking-tight">{founder.name}</p>
            <p className="meta mt-2 text-muted">{founder.role}</p>
            <p className="prose-lab mt-6">
              ILYNT Labs is founded and run by {founder.name}, who designs and builds its products, datasets and client
              systems.
            </p>
            <p className="mt-6 flex gap-6">
              <a href={founder.linkedin} className="link">
                LinkedIn
              </a>
              <Link href="/about" className="link">
                About the lab
              </Link>
            </p>
          </div>
          <div className="md:col-span-5">
            <p className="display text-[clamp(2rem,4vw,3.25rem)]">Have a problem worth building for? Write to us.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Contact us
              </Link>
              <a href={`mailto:${site.email}`} className="btn">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
