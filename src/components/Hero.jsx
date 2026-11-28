import { useEffect, useState } from "react";
import { site } from "../content";

const ROLES = [
  "Founder & CTO @ QueueFree",
  "Software & Product Builder",
  "Applied ML · Time-Series Modelling",
  "B.Tech CSE · AI & Data Science",
];

function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <span className="typewriter-text">
      {displayed}
      <span className="typewriter-cursor" aria-hidden>|</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24"
    >
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-xs font-semibold text-brand">
        <span className="h-2 w-2 rounded-full bg-brand" aria-hidden />
        Founder · Building software and ML systems
      </div>

      <div className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <p className="animate-fade-in animate-delay-fix text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            Founder · Product Builder · Applied ML
          </p>
          <h1 className="animate-fade-in-delay-1 animate-delay-fix mt-4 font-display text-hero font-semibold text-ink">
            {site.name}
          </h1>
          <p className="animate-fade-in-delay-2 animate-delay-fix mt-3 min-h-[1.75rem] text-lg font-medium text-brand sm:text-xl">
            <Typewriter />
          </p>
          <p className="animate-fade-in-delay-3 animate-delay-fix mt-4 max-w-xl text-base leading-relaxed text-ink/90">
            {site.tagline}
          </p>
          <p className="animate-fade-in-delay-4 animate-delay-fix mt-4 max-w-2xl border-l-2 border-brand/40 pl-4 text-sm font-medium leading-relaxed text-ink-muted sm:text-[15px]">
            {site.heroFocus}
          </p>
          <div className="animate-fade-in-delay-5 animate-delay-fix mt-10 flex flex-wrap gap-2.5">
            <a href="#projects" className="btn-primary min-w-[8.5rem] shadow-glow">
              Explore my work
            </a>
            <a href="#startup" className="btn-secondary min-w-[8.5rem]">
              QueueFree
            </a>
            <a href={site.links.github} target="_blank" rel="noreferrer" className="btn-ghost">
              GitHub
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              LinkedIn
            </a>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink-muted">
            {site.location} · {site.availability}
          </p>
        </div>

        <div className="animate-fade-in animate-delay-fix group shrink-0 self-center sm:self-start sm:pt-2">
          <div className="relative h-40 w-40 overflow-hidden rounded-[2rem] bg-surface-muted transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:h-52 sm:w-52">
            <img
              src="/profile.jpeg"
              alt="Portrait of Ashiq Rahman"
              className="h-full w-full object-cover grayscale-[20%] transition-all duration-500 group-hover:grayscale-0"
              style={{ objectPosition: "top" }}
              fetchPriority="high"
            />
            <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-ink/5" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
