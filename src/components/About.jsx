import Section from "./Section";
import { about, foundersNote } from "../content";

export default function About() {
  return (
    <Section id="about" className="border-t border-border/70">
      <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="section-label">About</h2>
          <p className="mt-4 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Product engineering grounded in measured execution.
          </p>
          <blockquote className="mt-8 border-l-2 border-brand/50 pl-4">
            <p className="text-sm italic leading-relaxed text-ink-muted">
              &ldquo;{foundersNote.body}&rdquo;
            </p>
          </blockquote>
        </div>

        <div className="space-y-8">
          <p className="text-base leading-relaxed text-ink/90 sm:text-lg">
            {about.bio}
          </p>

          <div className="editorial-card p-6">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Engineering principles
            </h3>
            <ul className="mt-4 space-y-3">
              {about.principles.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-ink/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {about.toolsLabel}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {about.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}