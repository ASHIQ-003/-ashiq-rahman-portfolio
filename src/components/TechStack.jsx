import Section from "./Section";
import { techStack } from "../content";

export default function TechStack() {
  return (
    <Section id="stack" className="border-t border-border/70">
      <div className="max-w-2xl">
        <h2 className="section-label">{techStack.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          {techStack.subtitle}
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.groups.map((g) => (
          <div key={g.name} className="editorial-card p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              {g.name}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border/70 bg-surface-muted px-3 py-1.5 text-xs font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}