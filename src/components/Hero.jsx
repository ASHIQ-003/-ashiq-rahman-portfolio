import { selectedWorkHighlights, site } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-brand" aria-hidden />
            <span>{site.location} · B.Tech CSE (AI &amp; Data Science)</span>
          </div>

          <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {site.headlineRole}
          </p>

          <h1 className="mt-3 font-display text-hero font-medium tracking-tight text-ink">
            {site.name}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/90 sm:text-xl">
            {site.tagline}
          </p>

          <p className="mt-4 max-w-2xl border-l-2 border-brand/50 pl-4 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {site.heroFocus}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#startup" className="btn-primary">
              Explore QueueFree
            </a>
            <a href="#projects" className="btn-secondary">
              View ML &amp; Engineering Work
            </a>
            <a
              href={site.links.resume}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary group"
            >
              Download Resume
              <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              GitHub
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              LinkedIn
            </a>
          </div>

          <p className="mt-6 text-xs text-ink-muted">
            {site.availability}
          </p>
        </div>

        <figure className="mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:ml-auto">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface-muted shadow-card">
            <img
              src={site.portrait}
              alt="Ashiq Rahman — Founder and CTO of QueueFree Technologies, Software Engineer in Chennai"
              width="330"
              height="412"
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-ink-muted">
            <span>Ashiq Rahman</span>
            <span className="text-brand">Founder &amp; CTO @ QueueFree</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-16 grid gap-4 border-t border-border/80 pt-10 sm:grid-cols-2">
        {selectedWorkHighlights.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="group editorial-card flex flex-col justify-between p-6 hover:border-brand/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                  {item.tag}
                </span>
                <IconArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </div>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.summary}
              </p>
            </div>
            <p className="mt-4 border-t border-border/70 pt-3 font-mono text-[11px] text-ink-muted">
              {item.meta}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}