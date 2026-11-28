import Section from "./Section";
import { projects, turbofanCaseStudy } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

function TurbofanCaseStudy() {
  const cs = turbofanCaseStudy;

  return (
    <article className="editorial-card mb-16 p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          {cs.category}
        </span>
        <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
          {cs.status}
        </span>
      </div>

      <h3 className="mt-4 font-display text-2xl font-medium leading-tight tracking-tight text-ink sm:text-3xl">
        {cs.title}
      </h3>

      <p className="mt-3 rounded-xl border border-border bg-surface-muted/60 px-4 py-3 text-xs leading-relaxed text-ink-muted">
        <span className="font-semibold text-ink">Scope note: </span>
        {cs.scopeNote}
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Problem
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/90">{cs.problem}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Anti-leakage protocol
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/90">{cs.approach}</p>
        </div>
      </div>

      {/* Pipeline Steps */}
      <div className="mt-8">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Pipeline architecture
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {cs.pipelineSteps.map((step, i) => (
            <div
              key={step.title}
              className="rounded-xl border border-border bg-surface-muted/40 p-3.5"
            >
              <span className="font-mono text-[10px] font-semibold text-brand">
                0{i + 1}
              </span>
              <p className="mt-1 text-xs font-semibold text-ink">{step.title}</p>
              <p className="mt-1 text-[11px] leading-snug text-ink-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FD001 Benchmark Table */}
      <div className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Audited FD001 benchmarks (OOF N=100 truncated draws)
          </p>
          <span className="font-mono text-[10px] text-ink-muted">
            Lower RMSE / MAE / PHM08 S₁₀₀ is better
          </span>
        </div>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-surface-muted/70 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                <th className="px-4 py-3 font-semibold">Model</th>
                <th className="px-4 py-3 font-semibold">RMSE</th>
                <th className="px-4 py-3 font-semibold">MAE</th>
                <th className="px-4 py-3 font-semibold">R²</th>
                <th className="px-4 py-3 font-semibold">PHM08 S₁₀₀</th>
                <th className="px-4 py-3 font-semibold">Bias</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {cs.fd001Benchmarks.map((row) => (
                <tr
                  key={row.model}
                  className={
                    row.highlight
                      ? "bg-brand/10 font-medium text-ink"
                      : "bg-surface/40 text-ink-muted"
                  }
                >
                  <td className="px-4 py-2.5 font-mono text-[11px] text-ink">
                    {row.model}
                  </td>
                  <td className="px-4 py-2.5 font-mono">
                    {row.rmse.toFixed(2)} ± {row.rmseStd.toFixed(2)}
                  </td>
                  <td className="px-4 py-2.5 font-mono">{row.mae.toFixed(2)}</td>
                  <td className="px-4 py-2.5 font-mono">{row.r2.toFixed(3)}</td>
                  <td className="px-4 py-2.5 font-mono">{row.phmS100.toFixed(1)}</td>
                  <td className="px-4 py-2.5 font-mono">{row.bias}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FD003 Summary + Lifecycle Buckets */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-xl border border-border bg-surface-muted/40 p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
            FD003 audited summary (LSTM seq_baselined)
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-[11px] text-ink-muted">OOF N=100 RMSE</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-ink">
                {cs.fd003Summary.rmse}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-ink-muted">OOF N=100 MAE</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-ink">
                {cs.fd003Summary.mae}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-ink-muted">R² Score</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-ink">
                {cs.fd003Summary.r2}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-ink-muted">PHM08 S₁₀₀</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-ink">
                {cs.fd003Summary.phmS100}
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-border/70 pt-3 font-mono text-[11px] text-ink-muted">
            5-Fold CV: {cs.fd003Summary.cvRmse}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface-muted/40 p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            FD001 lifecycle RMSE: causal baselined vs raw
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {cs.lifecycleBuckets.map((b) => (
              <div
                key={b.bucket}
                className="rounded-lg border border-border/80 bg-surface/60 px-3 py-2"
              >
                <p className="text-[10px] font-semibold text-ink-muted">{b.bucket}</p>
                <p className="mt-1 font-mono text-xs font-semibold text-brand">
                  {b.baselined.toFixed(2)}{" "}
                  <span className="font-normal text-ink-muted">
                    vs {b.raw.toFixed(2)}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SHAP Findings & Limitations */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="border-l-2 border-brand/40 pl-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
            SHAP interpretability findings
          </p>
          <ul className="mt-2.5 space-y-2">
            {cs.shapFindings.map((item) => (
              <li key={item} className="text-xs leading-relaxed text-ink/85">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-l-2 border-border pl-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Explicit limitations & open work
          </p>
          <ul className="mt-2.5 space-y-2">
            {cs.limitations.map((item) => (
              <li key={item} className="text-xs leading-relaxed text-ink-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Research Figures */}
      <div className="mt-8">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Research figures & experiment plots
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {cs.figures.map((fig) => (
            <figure
              key={fig.src}
              className="overflow-hidden rounded-xl border border-border bg-surface-muted/40"
            >
              <img
                src={fig.src}
                alt={fig.title}
                loading="lazy"
                className="aspect-[16/10] w-full bg-surface object-contain p-2"
              />
              <figcaption className="border-t border-border/70 px-4 py-3">
                <p className="text-xs font-semibold text-ink">{fig.title}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted">
                  {fig.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Tech & Link */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
        <div className="flex flex-wrap gap-2">
          {cs.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-surface-muted/50 px-2.5 py-1 font-mono text-[11px] text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <a
          href={cs.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:underline"
        >
          View GitHub profile
          <IconArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" className="border-t border-border/60">
      <div className="mb-12 max-w-2xl">
        <h2 className="section-label">Selected work & ML research</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">
          Controlled machine-learning research, security engineering, and systems interface experiments.
        </p>
      </div>

      <TurbofanCaseStudy />

      <div className="space-y-16">
        {projects.map((project) => (
          <article
            key={project.id}
            className="grid items-start gap-7 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-muted/50">
              {project.imageSrc && (
                <img
                  src={project.imageSrc}
                  alt={`${project.title} preview`}
                  className="h-full min-h-64 w-full object-cover"
                  loading="lazy"
                />
              )}
            </div>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.17em] text-brand">
                  {project.category}
                </span>
                <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-medium leading-tight tracking-tight text-ink sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                <span className="font-semibold text-ink">Problem. </span>
                {project.problem}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">
                {project.description}
              </p>

              {project.contribution && (
                <div className="mt-5 border-l-2 border-brand/40 pl-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                    My work
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    {project.contribution}
                  </p>
                </div>
              )}

              {project.details?.length > 0 && (
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {project.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-2 text-xs leading-relaxed text-ink-muted"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70"
                        aria-hidden
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 border-t border-border/70 pt-4">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="font-mono text-[11px] font-medium text-ink-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
                  >
                    View live demo
                    <IconArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    Source code
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
