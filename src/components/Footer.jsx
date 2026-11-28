import { site } from "../content";

const links = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "QueueFree", href: site.links.startup },
  { label: "Resume", href: site.links.resume },
  { label: "Email", href: `mailto:${site.email}` },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/80 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 sm:px-6 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-3 md:justify-start">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand font-mono text-xs font-bold text-brand-fg">
              AR
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-ink">
              {site.name}
            </span>
          </div>
          <p className="mt-3 text-sm text-ink-muted">
            {site.headlineRole} · {site.location}
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="text-sm font-semibold text-ink-muted transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-4 text-center text-xs leading-relaxed text-ink-muted sm:px-6">
        Built with React, Vite, and Tailwind CSS. All benchmarks and product stages reflect audited current status.
      </p>
      <p className="mt-3 text-center text-xs text-ink-muted/80">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
