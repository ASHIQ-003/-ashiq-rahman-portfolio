import Section from "./Section";
import { impact, site } from "../content";

export default function Impact() {
  return (
    <Section id="impact" className="border-t border-border/80">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <h2 className="section-label">{impact.headline}</h2>
          <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink sm:text-base">
            {impact.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3.5">
                <span
                  className="mt-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-[10px] font-bold text-brand"
                  aria-hidden
                >
                  ✓
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full max-w-md">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
            At a glance
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
            {impact.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-surface-muted/60 px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-card"
              >
                <p className="text-xl font-bold tracking-tight text-ink">{metric.value}</p>
                <p className="mt-1.5 text-xs font-medium leading-snug text-ink-muted">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 flex max-w-xl items-start gap-5 rounded-2xl border border-border bg-surface-muted/50 p-5 sm:p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10">
          <span className="text-xl" aria-hidden>↗</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">See the work, not just the claims</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            I keep my public engineering work on{" "}
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            >
              GitHub
            </a>
            . Project notes and benchmark results will be published with their limitations clearly stated.
          </p>
        </div>
      </div>
    </Section>
  );
}
