import { site } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-7xl px-6 pb-24 pt-32 sm:pb-32 sm:pt-40 lg:flex lg:items-center lg:gap-16 lg:px-8"
    >
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-brand/20 to-brand/5 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
        </div>
      </div>

      {/* Left Column */}
      <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0">
        {/* Identity pill */}
        <div className="animate-cinematic-in mb-8 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
          Founder · Chennai, India
        </div>

        <h1 className="animate-cinematic-in font-brutalist text-6xl tracking-wide text-ink sm:text-[5.5rem] leading-[0.95] mt-4">
          ASHIQ{" "}
          <span className="text-brand">RAHMAN</span>
        </h1>

        <p className="animate-cinematic-in animate-delay-200 mt-6 text-lg font-semibold text-ink/80 tracking-wide">
          Founder · Software Engineer · Applied ML Builder
        </p>

        <p className="animate-cinematic-in animate-delay-300 mt-4 text-base leading-8 text-ink/60 max-w-lg">
          {site.tagline}
        </p>

        {/* Role badges */}
        <div className="animate-cinematic-in animate-delay-350 mt-6 flex flex-wrap gap-2">
          {["Founder @ QueueFree", "B.Tech CSE — AI & DS", "Applied ML Research"].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-ink/70"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="animate-cinematic-in animate-delay-400 mt-10 flex flex-wrap items-center gap-4">
          <a href="#startup" className="btn-primary">
            Explore QueueFree
          </a>
          <a href="#projects" className="group text-sm font-semibold leading-6 text-ink flex items-center gap-2">
            View projects
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href={site.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-sm font-semibold leading-6 text-ink/60 hover:text-ink flex items-center gap-1.5 transition-colors"
          >
            Resume
            <IconArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Right Column: Profile Photo */}
      <div className="animate-cinematic-in animate-delay-500 mx-auto mt-16 flex max-w-2xl lg:ml-16 lg:mt-0 lg:max-w-none lg:flex-none">
        <div className="relative w-72 sm:w-80 lg:w-96 aspect-[4/5] rounded-2xl bg-surface/5 p-2 ring-1 ring-white/10 backdrop-blur-md shadow-2xl animate-float-subtle">

          {/* Profile Image */}
          <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#0d0d10] ring-1 ring-white/5 group">
            <img
              src="/profile.jpg"
              alt="Ashiq Rahman — Founder & CTO of QueueFree Technologies"
              className="h-full w-full object-cover object-top opacity-95 transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Status card */}
          <div className="absolute -bottom-8 -left-4 sm:-left-8 rounded-xl border border-white/10 bg-[#0d0d10]/90 p-4 backdrop-blur-xl shadow-2xl w-64 sm:w-72 z-10">
            <div className="flex items-center gap-1.5 mb-2">
              <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-ink-muted">
              <p><span className="text-brand">~</span> ./status.sh</p>
              <p className="mt-1 text-ink/90">QueueFree: deployed ✓</p>
              <p className="mt-1 text-ink/90">Turbofan ML: training...</p>
              <p className="mt-1 text-[#27c93f]">Building in public.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}