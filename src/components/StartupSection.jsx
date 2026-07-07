import Section from "./Section";
import { site } from "../content";
import { IconArrowUpRight } from "./icons.jsx";
import { useTilt } from "../hooks/useTilt";

function FeatureCard({ title, desc, highlight }) {
  const tiltRef = useTilt({ max: 2, scale: 1.01 });

  return (
    <div 
      ref={tiltRef}
      className="group relative flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-[#0d0d10] hover:border-white/10 transition-colors duration-500 overflow-hidden"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-brand/5 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      
      <div>
        <div className="text-brand font-brutalist text-3xl mb-4" style={{ transform: "translateZ(15px)" }}>
          {highlight}
        </div>
        <h3 className="font-display text-xl font-bold text-ink mb-3" style={{ transform: "translateZ(10px)" }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-ink/70" style={{ transform: "translateZ(5px)" }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function StartupSection() {
  return (
    <Section id="startup" className="border-t border-border/50 pt-32 pb-24">
      
      {/* Flagship Header with Spinning Motif */}
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-24">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface-muted/50 border border-white/5 mb-8">
          <svg className="animate-[spin_4s_linear_infinite]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 29" width="16" fill="none">
            <circle cx="12.5" cy="5" r="4" fill="#1f1f22" />
            <circle cx="4" cy="12" r="4" fill="#1f1f22" />
            <circle cx="21" cy="12" r="4" fill="#1f1f22" />
            <circle cx="7" cy="22" r="4" fill="#1f1f22" />
            <circle cx="18" cy="22" r="4" fill="#1f1f22" />
            <circle cx="12.5" cy="14" r="4" fill="#00d2c8" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Flagship Startup</span>
        </div>

        <h2 className="font-brutalist text-7xl sm:text-8xl tracking-tight text-ink uppercase mb-8">
          QueueFree
        </h2>
        
        <p className="text-xl sm:text-2xl leading-relaxed text-ink/80 max-w-3xl">
          Building the infrastructure that modernizes healthcare operations. 
          QueueFree eliminates waiting rooms, optimizes patient flow, and gives hospitals the real-time data they need to scale.
        </p>

        {/* Action Area moved up to be part of the Hero typography */}
        <div className="mt-12 flex items-center justify-center gap-6">
          <a 
            href={site.links.startup} 
            target="_blank" 
            rel="noreferrer"
            className="btn-primary group"
          >
            Explore QueueFree
            <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Bento Grid / Typographic Features (Replaces Screenshot) */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto" style={{ perspective: "1200px" }}>
        
        {/* Large Feature Span */}
        <div className="sm:col-span-2 lg:col-span-2 relative p-10 rounded-2xl border border-white/5 bg-gradient-to-br from-[#111] to-[#0a0a0a] overflow-hidden group">
           <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
             <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#00d2c8" strokeWidth="1">
               <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
             </svg>
           </div>
           <div className="relative z-10 flex flex-col h-full justify-between">
             <div>
               <span className="text-xs font-bold uppercase tracking-widest text-brand mb-4 block">Core Infrastructure</span>
               <h3 className="font-brutalist text-4xl sm:text-5xl text-ink uppercase mb-4">Live Queue <br/>Visualization</h3>
               <p className="text-lg text-ink/70 max-w-md">
                 Real-time web sockets power a live dashboard for hospital admins and waiting patients, guaranteeing zero latency sync.
               </p>
             </div>
             <div className="flex gap-2 mt-8">
               <span className="px-3 py-1 rounded bg-[#161616] text-xs font-mono text-ink-muted border border-white/5">React</span>
               <span className="px-3 py-1 rounded bg-[#161616] text-xs font-mono text-ink-muted border border-white/5">Firebase</span>
               <span className="px-3 py-1 rounded bg-[#161616] text-xs font-mono text-ink-muted border border-white/5">WebSockets</span>
             </div>
           </div>
        </div>

        <FeatureCard 
          highlight="100%"
          title="QR Check-in Flow" 
          desc="Frictionless entry for patients. Scan, enter details, and track position in line directly from any mobile browser."
        />

        <FeatureCard 
          highlight="AI"
          title="Predictive Analytics" 
          desc="Machine learning models analyze peak hours and detect bottlenecks to optimize hospital staffing automatically."
        />

        <FeatureCard 
          highlight="0"
          title="App Downloads" 
          desc="Engineered entirely as a progressive web app (PWA), ensuring maximum accessibility for elderly or low-tech patients."
        />

        <div className="sm:col-span-2 lg:col-span-1 relative p-8 rounded-2xl border border-white/5 bg-[#0d0d10] flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center mb-6">
            <div className="w-8 h-8 rounded-full bg-brand animate-pulse" />
          </div>
          <h3 className="font-bold text-xl text-ink mb-2">High Availability</h3>
          <p className="text-sm text-ink-muted">Deployed on enterprise-grade cloud infrastructure for 99.99% uptime.</p>
        </div>

      </div>

    </Section>
  );
}
