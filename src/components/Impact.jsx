import Section from "./Section";
import { impact } from "../content";
import { useTilt } from "../hooks/useTilt";
import { IconArrowUpRight } from "./icons.jsx";

function MetricCard({ m }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center group">
      {/* Sleek Display Value (Not brutalist, handles text better) */}
      <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-brand mb-3 transition-transform duration-500 group-hover:scale-105">
        {m.value}
      </p>
      
      {/* Sleek Label */}
      <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted group-hover:text-ink transition-colors duration-300">
        {m.label}
      </p>
    </div>
  );
}

export default function Impact() {
  return (
    <Section id="impact" className="border-t border-border/50 pt-32 pb-24">
      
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
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Metrics</span>
        </div>

        <h2 className="font-brutalist text-5xl sm:text-7xl tracking-tight text-ink uppercase mb-6">
          Performance
        </h2>
        
        <p className="text-lg leading-relaxed text-ink/70 max-w-2xl">
          Engineering is about measurable impact. Here is the concrete data behind the systems I build and scale.
        </p>
      </div>

      {/* Unified Metrics Bar */}
      <div className="max-w-5xl mx-auto mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/5 border border-white/5 rounded-2xl bg-[#0a0a0a] overflow-hidden shadow-2xl">
          {impact.metrics.map((m) => (
            <MetricCard key={m.label} m={m} />
          ))}
        </div>
      </div>

      {/* Impact Highlights Grid (Replaces the boring bullet list) */}
      <div className="grid gap-6 sm:grid-cols-2 max-w-6xl mx-auto">
        {impact.bullets.map((b, i) => (
          <div 
            key={i} 
            className="group flex gap-5 p-6 rounded-2xl border border-white/5 bg-[#0a0a0a] hover:bg-[#111] transition-colors duration-300"
          >
            <div className="shrink-0 mt-1">
              <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-brand animate-pulse" />
              </div>
            </div>
            <p className="text-base leading-relaxed text-ink/80 group-hover:text-ink transition-colors duration-300">
              {b}
            </p>
          </div>
        ))}
      </div>

    </Section>
  );
}
