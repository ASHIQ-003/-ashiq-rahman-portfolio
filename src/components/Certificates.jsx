import { useState } from "react";
import Section from "./Section";
import { certificates, site } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

const CATEGORIES = ["All", "AI/ML", "Data", "Security", "Cloud", "Other"];

export default function Certificates() {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const filtered = active === "All" ? certificates : certificates.filter((c) => c.category === active);
  const visible = expanded ? filtered : filtered.slice(0, 6);

  return (
    <Section id="certificates" className="border-t border-border/70">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="section-label">Verified Certifications</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Direct credential verification links across AI/ML, cloud engineering, cybersecurity, and analytics.
          </p>
        </div>

        <a
          href={`${site.links.linkedin}/details/certifications/`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
        >
          View all on LinkedIn
          <IconArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActive(cat);
                setExpanded(false);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-ink text-surface"
                  : "border border-border bg-surface-elevated text-ink-muted hover:text-ink"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert) => (
          <a
            key={cert.id}
            href={cert.verifyUrl}
            target="_blank"
            rel="noreferrer"
            className="group editorial-card flex flex-col justify-between p-5 hover:border-brand/40"
          >
            <div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono font-semibold uppercase tracking-wider text-ink-muted">
                  {cert.issuer}
                </span>
                <span className="font-mono text-ink-muted">{cert.date}</span>
              </div>
              <h3 className="mt-3 text-sm font-semibold leading-snug text-ink group-hover:text-brand transition-colors">
                {cert.title}
              </h3>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3">
              <span className="truncate font-mono text-[10px] text-ink-muted max-w-[160px]">
                {cert.credentialId ? `ID: ${cert.credentialId}` : cert.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand">
                Verify <IconArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {filtered.length > 6 && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="btn-secondary text-xs"
          >
            {expanded ? "Show fewer certifications" : `Show all ${filtered.length} certifications`}
          </button>
        </div>
      )}
    </Section>
  );
}