import Section from "./Section";
import { about } from "../content";

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div>
          <h2 className="section-label">About the builder</h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">
            Product thinking, practical engineering, and measurable experiments.
          </p>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-ink sm:text-xl">
            {about.bio}
          </p>
          <div className="mt-10">
            <h3 className="text-sm font-semibold text-ink">{about.toolsLabel}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-surface-muted/80 px-3.5 py-1.5 text-sm font-medium text-ink shadow-sm transition-shadow hover:shadow-card"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
