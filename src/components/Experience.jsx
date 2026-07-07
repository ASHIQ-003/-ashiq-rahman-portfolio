import Section from "./Section";
import { experience, education } from "../content";

export default function Experience() {
  return (
    <Section id="experience" className="border-t border-border/50 pt-32 pb-32">
      
      {/* Centered Brutalist Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface-muted/50 border border-white/5 mb-8">
          <svg className="animate-[spin_4s_linear_infinite]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 29" width="16" fill="none">
            <circle cx="12.5" cy="5" r="4" fill="#1f1f22" />
            <circle cx="4" cy="12" r="4" fill="#1f1f22" />
            <circle cx="21" cy="12" r="4" fill="#1f1f22" />
            <circle cx="7" cy="22" r="4" fill="#1f1f22" />
            <circle cx="18" cy="22" r="4" fill="#1f1f22" />
            <circle cx="12.5" cy="14" r="4" fill="#00d2c8" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Trajectory</span>
        </div>

        <h2 className="font-brutalist text-6xl sm:text-7xl md:text-8xl tracking-tight text-ink uppercase leading-[0.9] mb-8">
          Timeline
        </h2>
      </div>

      {/* Vertical Line Timeline */}
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l border-white/10 ml-4 md:ml-0">
          {experience.map((item, i) => (
            <div key={i} className="mb-16 ml-8 md:ml-12 relative group">
              
              {/* Timeline Dot */}
              <span className="absolute -left-[41px] md:-left-[57px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0d0d10] border-2 border-white/20 transition-all duration-300 group-hover:border-brand group-hover:scale-125">
                <span className="h-1.5 w-1.5 rounded-full bg-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </span>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-brand">{item.period}</span>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink/70 max-w-2xl">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Footer */}
      <div className="mt-24 max-w-4xl mx-auto border-t border-white/5 pt-12">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink-muted mb-6 flex items-center gap-4">
          <span className="w-8 h-[1px] bg-white/10"></span>
          Education
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((item, i) => (
            <div key={i} className="p-6 rounded-2xl border border-white/5 bg-[#0d0d10] hover:border-brand/30 transition-colors">
              <h4 className="font-bold text-ink mb-2">{item.title}</h4>
              <p className="text-sm text-ink-muted mb-1">{item.detail}</p>
              <p className="text-xs font-mono text-ink-muted/50">{item.period}</p>
            </div>
          ))}
        </div>
      </div>

    </Section>
  );
}
