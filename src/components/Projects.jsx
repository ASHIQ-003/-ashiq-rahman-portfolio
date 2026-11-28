import Section from "./Section";
import { projects } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

const statusConfig = {
  live: { label: "Live", color: "bg-[#27c93f]/10 text-[#27c93f] border-[#27c93f]/20" },
  "in-progress": { label: "In Progress", color: "bg-brand/10 text-brand border-brand/20" },
  archived: { label: "Archived", color: "bg-white/5 text-ink-muted border-white/10" },
};

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" className="border-t border-border/50 pt-32 pb-24">

      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-24 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface-muted/50 border border-white/5">
          <svg className="animate-[spin_4s_linear_infinite]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 29" width="16" fill="none">
            <circle cx="12.5" cy="5" r="4" fill="#1f1f22" />
            <circle cx="4" cy="12" r="4" fill="#1f1f22" />
            <circle cx="21" cy="12" r="4" fill="#1f1f22" />
            <circle cx="7" cy="22" r="4" fill="#1f1f22" />
            <circle cx="18" cy="22" r="4" fill="#1f1f22" />
            <circle cx="12.5" cy="14" r="4" fill="#00d2c8" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Engineering Work</span>
        </div>
        <h2 className="font-brutalist text-5xl sm:text-6xl tracking-wide uppercase text-ink mt-6">
          Selected Projects
        </h2>
        <p className="text-lg text-ink-muted mt-4 max-w-xl">
          Real systems I've built, deployed, and learned from — including ongoing ML research.
        </p>
      </div>

      {/* Featured: Turbofan ML — Full-width case study card */}
      {featured && (
        <div className="mb-32 rounded-3xl border border-white/10 bg-[#0a0a0a] p-8 sm:p-12 lg:p-16 shadow-2xl ring-1 ring-white/5 relative overflow-hidden">
          {/* Background teal glow */}
          <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand/5 blur-3xl" />

          <div className="relative">
            {/* Featured badge + Status */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="rounded-full bg-brand/10 border border-brand/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
                Featured Research
              </span>
              <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusConfig[featured.status]?.color}`}>
                {statusConfig[featured.status]?.label}
              </span>
            </div>

            <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20">

              {/* Left: Details */}
              <div>
                <h3 className="font-brutalist text-3xl sm:text-4xl lg:text-5xl tracking-wide uppercase text-ink leading-tight mb-6">
                  Turbofan Engine{" "}
                  <span className="text-brand">RUL</span>{" "}
                  Estimation
                </h3>

                <p className="text-base sm:text-lg leading-relaxed text-ink/70 mb-8">
                  {featured.problem}
                </p>

                <p className="text-sm leading-relaxed text-ink/60 mb-10">
                  {featured.description}
                </p>

                {/* Technical highlights */}
                <div className="mb-10">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-4">
                    Technical scope
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {featured.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-ink/70">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mb-10">
                  {featured.tech.map((t) => (
                    <span key={t} className="rounded-full bg-[#111] border border-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink/80">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Important note */}
                {featured.note && (
                  <p className="text-xs text-ink/40 italic border-l-2 border-brand/30 pl-4 leading-relaxed">
                    {featured.note}
                  </p>
                )}

                {featured.github && (
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-brand transition-colors group"
                  >
                    View on GitHub
                    <IconArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>

              {/* Right: Visual placeholder / dataset info */}
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-white/5 bg-[#0d0d10] p-8 font-mono text-xs text-ink/50 leading-relaxed">
                  <p className="text-brand mb-3 font-bold not-italic">Dataset: NASA C-MAPSS</p>
                  <p>FD001 — Single condition, single fault</p>
                  <p>FD002 — Multi condition, single fault</p>
                  <p>FD003 — Single condition, multiple faults</p>
                  <p>FD004 — Multi condition, multiple faults</p>
                  <div className="mt-6 border-t border-white/5 pt-6">
                    <p className="text-brand mb-2 font-bold not-italic">Model: LSTM Sequence Network</p>
                    <p>Input: Multivariate sensor time-series</p>
                    <p>Target: Remaining Useful Life (RUL)</p>
                    <p>Eval: PHM08 scoring function</p>
                  </div>
                  <div className="mt-6 border-t border-white/5 pt-6 text-brand/70">
                    <p>Experiments: running...</p>
                    <p>Benchmarks: pending audit</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/5 bg-[#0d0d10] p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-4">Research approach</p>
                  <div className="flex flex-col gap-3">
                    {["Data exploration & sensor selection", "Degradation modelling", "LSTM training & tuning", "Cross-dataset evaluation", "PHM08 scoring & analysis"].map((step, i) => (
                      <div key={step} className="flex items-center gap-3 text-sm text-ink/60">
                        <span className="text-brand font-mono text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Other Projects */}
      <div className="flex flex-col gap-20">
        {rest.map((p, i) => {
          const shortTitle = p.title.split(" — ")[0];
          const isReversed = i % 2 !== 0;
          const statusStyle = statusConfig[p.status] || statusConfig.archived;

          return (
            <div
              key={p.id}
              className={`flex flex-col gap-12 lg:gap-20 items-center ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
            >
              {/* Image Area */}
              <div className="w-full lg:w-3/5 group">
                <a
                  href={p.demo || p.github || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="block relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d10] shadow-2xl ring-1 ring-white/5 transition-transform duration-500 hover:-translate-y-2"
                >
                  <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center backdrop-blur-sm">
                    <span className="bg-ink text-surface px-6 py-3 rounded-full font-bold tracking-wide text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      View Project <IconArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  {p.imageSrc ? (
                    <img
                      src={p.imageSrc}
                      alt={`${p.title} preview`}
                      className="w-full h-auto object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                  ) : (
                    <div className="w-full aspect-[16/10] flex items-center justify-center bg-surface-muted/20">
                      <span className="font-brutalist text-4xl text-ink-muted opacity-20">{shortTitle}</span>
                    </div>
                  )}
                </a>
              </div>

              {/* Details Area */}
              <div className="w-full lg:w-2/5 flex flex-col gap-5">
                <span className={`self-start rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle.color}`}>
                  {statusStyle.label}
                </span>

                <h3 className="font-brutalist text-3xl sm:text-4xl tracking-wide uppercase text-ink">
                  {shortTitle}
                </h3>

                <p className="text-sm text-ink/60 leading-relaxed">{p.problem}</p>
                <p className="text-base leading-relaxed text-ink/80">{p.description}</p>

                <div className="flex flex-wrap gap-2 mt-1">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-full bg-[#111] border border-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ink/80">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-2 flex items-center gap-6">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="group/link flex items-center gap-2 text-sm font-bold text-ink hover:text-brand transition-colors">
                      Live Demo
                      <IconArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-ink-muted hover:text-ink transition-colors">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}