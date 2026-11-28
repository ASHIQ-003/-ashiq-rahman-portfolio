import Section from "./Section";
import { foundersNote } from "../content";

export default function FoundersNote() {
  return (
    <Section className="border-t border-border/70">
      <blockquote className="editorial-card p-6 sm:p-8">
        <p className="section-label">{foundersNote.title}</p>
        <p className="mt-4 font-display text-lg italic leading-relaxed text-ink sm:text-xl">
          &ldquo;{foundersNote.body}&rdquo;
        </p>
      </blockquote>
    </Section>
  );
}