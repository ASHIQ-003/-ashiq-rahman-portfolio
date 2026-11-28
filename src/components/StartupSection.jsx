import Section from "./Section";
import { startup } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

export default function StartupSection() {
  return (
    <Section id="startup" className="border-t border-border/70">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Left: Title, Metadata & Problem */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
            Project 01 · Flagship Startup
          </div>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            {startup.title}
          </h2>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">
            {startup.company}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-border/80 py-6">
            {startup.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {s.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Problem statement
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/85">
              {startup.problem}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={startup.url}
              target="_blank"
              rel="noreferrer"
              className="btn-primary group"
            >
              Visit QueueFree
              <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Right: Founder Story, Architecture Flow & Stack */}
        <div className="space-y-8">
          <div className="editorial-card p-6 sm:p-8">
            <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
              {startup.thesisTitle}
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/85 sm:text-[15px]">
              {startup.thesisBody.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Architecture Flow */}
          <div className="editorial-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                System Architecture &amp; Role Workflows
              </h3>
              <span className="font-mono text-[10px] text-ink-muted">
                Patient · Reception · Doctor · Admin
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {startup.architecture.map((node) => (
                <div
                  key={node.step}
                  className="rounded-xl border border-border/80 bg-surface p-4"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                    {node.step}
                  </p>
                  <h4 className="mt-2 text-sm font-semibold text-ink">
                    {node.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-5">
              {startup.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-surface-muted px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}