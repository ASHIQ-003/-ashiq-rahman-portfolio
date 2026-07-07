import Section from "./Section";
import { projects } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

export default function Projects() {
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
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Portfolio</span>
        </div>
        <h2 className="font-brutalist text-5xl sm:text-6xl tracking-wide uppercase text-ink mt-6">
          Engineering Work
        </h2>
        <p className="text-lg text-ink-muted mt-4">
          Production-grade systems, AI interfaces, and secure infrastructure.
        </p>
      </div>

      {/* Alternating Featured Projects Layout */}
      <div className="flex flex-col gap-32">
        {projects.map((p, i) => {
          const shortTitle = p.title.split(" — ")[0];
          // Alternate layout direction for desktop
          const isReversed = i % 2 !== 0;

          return (
            <div 
              key={p.id} 
              className={`flex flex-col gap-12 lg:gap-20 items-center ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
            >
              
              {/* Project Image Area (60% width on Desktop) */}
              <div className="w-full lg:w-3/5 group">
                <a 
                  href={p.demo || p.repo} 
                  target="_blank" 
                  rel="noreferrer"
                  className="block relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d10] shadow-2xl ring-1 ring-white/5 transition-transform duration-500 hover:-translate-y-2 hover:shadow-brand/20"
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
                      <span className="font-brutalist text-4xl text-ink-muted opacity-30">{shortTitle}</span>
                    </div>
                  )}
                </a>
              </div>

              {/* Project Details Area (40% width on Desktop) */}
              <div className="w-full lg:w-2/5 flex flex-col gap-6">
                
                <h3 className="font-brutalist text-4xl sm:text-5xl tracking-wide uppercase text-ink">
                  {shortTitle}
                </h3>
                
                <p className="text-lg leading-relaxed text-ink/80">
                  {p.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2.5 mt-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#161616] border border-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink/80 shadow-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-6 flex items-center gap-6">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-brand"
                    >
                      Live Demo
                      <IconArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                    >
                      View Source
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
