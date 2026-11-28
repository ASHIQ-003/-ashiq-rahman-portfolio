import Section from "./Section";
import { projects } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

function ProjectVisual({ project, index }) {
  if (project.imageSrc) {
    return (
      <img
        src={project.imageSrc}
        alt={`${project.title} preview`}
        className="h-full min-h-64 w-full object-cover"
        loading="lazy"
      />
    );
  }

  return (
    <div className="flex min-h-64 h-full flex-col justify-between rounded-2xl border border-border bg-surface-muted/70 p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted">
        <span>{project.visual.eyebrow}</span>
        <span>0{index + 1}</span>
      </div>
      <div className="py-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
          {project.category}
        </p>
        <h4 className="mt-4 max-w-sm font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
          {project.visual.heading}
        </h4>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
          {project.visual.supporting}
        </p>
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          {project.visual.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-border bg-surface px-2.5 py-1 text-[9px] font-semibold tracking-[0.12em] text-ink-muted"
            >
              {chip}
            </span>
          ))}
        </div>
        <p className="mt-4 border-t border-border/70 pt-3 font-mono text-[10px] leading-relaxed text-ink-muted">
          {project.visual.footnote}
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" className="border-t border-border/60">
      <div className="mb-14 max-w-2xl">
        <h2 className="section-label">Selected work & research</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">
          A closer look at what I am building, how I approach the problems, and the engineering behind each project.
        </p>
      </div>

      <div className="space-y-16">
        {projects.map((project, index) => (
          <article key={project.id} className="grid items-start gap-7 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
            <div className="overflow-hidden rounded-2xl">
              <ProjectVisual project={project} index={index} />
            </div>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-brand">
                  {project.category}
                </span>
                <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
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
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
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
                    <li key={detail} className="flex gap-2 text-xs leading-relaxed text-ink-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70" aria-hidden />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 border-t border-border/70 pt-4">
                {project.tech.map((technology) => (
                  <span key={technology} className="text-[11px] font-semibold text-ink-muted">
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
                {project.linksNote && (
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {project.linksNote}
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
