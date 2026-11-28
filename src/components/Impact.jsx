import Section from "./Section";
import { impact, site } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

export default function Impact() {
  return (
    <Section id="impact" className="border-t border-border/70">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="section-label">{impact.headline}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {impact.subtitle}
          </p>
        </div>
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary group self-start md:self-auto"
        >
          Inspect GitHub
          <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {impact.metrics.map((m) => (
          <div key={m.label} className="editorial-card p-5">
            <p className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              {m.value}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {m.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {impact.bullets.map((b) => (
          <div key={b} className="editorial-card flex items-start gap-3.5 p-5">
            <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-[10px] font-bold text-brand" aria-hidden>
              ✓
            </span>
            <p className="text-sm leading-relaxed text-ink/85">{b}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}