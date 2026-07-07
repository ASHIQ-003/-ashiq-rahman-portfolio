import Section from "./Section";
import { about } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

export default function About() {
  return (
    <Section id="about" className="border-t border-border/50 pt-32 pb-32">
      
      {/* Header Tag */}
      <div className="flex items-center gap-3 mb-16 max-w-6xl mx-auto">
        <svg className="animate-[spin_4s_linear_infinite]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 29" width="16" fill="none">
          <circle cx="12.5" cy="5" r="4" fill="#1f1f22" />
          <circle cx="4" cy="12" r="4" fill="#1f1f22" />
          <circle cx="21" cy="12" r="4" fill="#1f1f22" />
          <circle cx="7" cy="22" r="4" fill="#1f1f22" />
          <circle cx="18" cy="22" r="4" fill="#1f1f22" />
          <circle cx="12.5" cy="14" r="4" fill="#00d2c8" />
        </svg>
        <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">The Engineer</span>
      </div>

      {/* Split Layout */}
      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 items-start max-w-6xl mx-auto">
        
        {/* Left: Massive Brutalist Title */}
        <div className="lg:sticky lg:top-32">
          <h2 className="font-brutalist text-6xl sm:text-7xl md:text-8xl tracking-tight text-ink uppercase leading-[0.9]">
            Systems <br className="hidden sm:block" />
            <span className="text-brand">Over</span> <br className="hidden sm:block" />
            Syntax
          </h2>
        </div>

        {/* Right: Bio & Capabilities */}
        <div className="flex flex-col gap-16 mt-4 lg:mt-0">
          
          <p className="text-xl sm:text-2xl leading-relaxed text-ink/80 font-display">
            {about.bio}
          </p>

          <div className="border-t border-white/5 pt-12">
            <h3 className="text-sm font-bold uppercase tracking-widest text-ink-muted mb-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand" />
              {about.toolsLabel}
            </h3>
            
            <div className="flex flex-wrap gap-3">
              {about.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/5 bg-[#0a0a0a] px-6 py-3 text-sm font-semibold tracking-wide text-ink hover:border-brand/40 hover:text-brand transition-colors duration-300 shadow-sm flex items-center gap-2 cursor-default group"
                >
                  {s}
                  <IconArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </span>
              ))}
            </div>
          </div>
          
        </div>
        
      </div>
    </Section>
  );
}
