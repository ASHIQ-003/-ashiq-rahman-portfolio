import { useState } from "react";
import Section from "./Section";
import { certificates } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

const CATEGORIES = ["All", "AI/ML", "Cloud", "Security", "Data", "Other"];

export default function Certificates() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? certificates
      : certificates.filter((c) => c.category === active);

  return (
    <Section id="certificates" className="border-t border-border/50 pt-32 pb-24">
      
      {/* Brutalist Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-20 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface-muted/50 border border-white/5">
          <svg className="animate-[spin_4s_linear_infinite]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 29" width="16" fill="none">
            <circle cx="12.5" cy="5" r="4" fill="#1f1f22" />
            <circle cx="4" cy="12" r="4" fill="#1f1f22" />
            <circle cx="21" cy="12" r="4" fill="#1f1f22" />
            <circle cx="7" cy="22" r="4" fill="#1f1f22" />
            <circle cx="18" cy="22" r="4" fill="#1f1f22" />
            <circle cx="12.5" cy="14" r="4" fill="#00d2c8" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Credentials</span>
        </div>
        <h2 className="font-brutalist text-5xl sm:text-6xl tracking-wide uppercase text-ink mt-6">
          Certifications
        </h2>
        <p className="text-lg text-ink-muted mt-4">
          Verified industry licenses across AI, cloud architecture, and cybersecurity.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                isActive
                  ? "bg-ink text-surface shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                  : "bg-surface-muted/30 text-ink-muted border border-white/5 hover:text-ink hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Certifications */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert) => (
          <a
            key={cert.id}
            href={cert.verifyUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-[#0d0d10] transition-all duration-500 hover:border-brand/30 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,210,200,0.05)]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-ink-muted group-hover:text-ink transition-colors duration-300">
                  {cert.issuer}
                </span>
                <span className="text-xs font-medium text-ink-muted/50">
                  {cert.date}
                </span>
              </div>
              <h3 className="text-lg font-semibold leading-snug text-ink/90 group-hover:text-ink transition-colors duration-300">
                {cert.title}
              </h3>
            </div>

            <div className="mt-12 flex items-center justify-between pt-4 border-t border-white/5">
              {cert.credentialId ? (
                <span className="font-mono text-xs text-ink-muted/50 truncate max-w-[150px]">
                  ID: {cert.credentialId}
                </span>
              ) : (
                <span className="text-xs text-ink-muted/30">—</span>
              )}
              <span className="flex items-center gap-1.5 text-xs font-bold text-brand opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                Verify <IconArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-24 text-center text-ink-muted">
          No certifications found in this category.
        </div>
      )}

      {/* Footer Link */}
      <div className="mt-16 text-center">
        <a
          href="https://www.linkedin.com/in/ashiq-rahman-48a550314/details/certifications/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-ink-muted hover:text-ink transition-colors duration-300"
        >
          View all on LinkedIn <IconArrowUpRight className="w-4 h-4" />
        </a>
      </div>

    </Section>
  );
}
