import Section from "./Section";
import { buildingTowards, education, experience } from "../content";

export default function Experience() {
  return (
    <Section id="experience" className="border-t border-border/70">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <h2 className="section-label">Experience &amp; trajectory</h2>
          <ol className="relative mt-8 space-y-8 border-l border-border pl-6">
            {experience.map((item) => (
              <li key={item.title} className="relative">
                <span
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-brand bg-surface"
                  aria-hidden
                />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                  {item.period}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-medium tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 border-t border-border/70 pt-8">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Education
            </h3>
            <div className="mt-4 space-y-3">
              {education.map((edu) => (
                <div key={edu.title} className="editorial-card p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-ink">{edu.title}</h4>
                    <span className="font-mono text-[11px] text-brand">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="section-label">Current focus</h2>
          <ul className="mt-8 space-y-4">
            {buildingTowards.map((item, idx) => (
              <li key={item} className="editorial-card flex items-start gap-4 p-5">
                <span className="font-mono text-xs font-bold text-brand">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-ink/85">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}