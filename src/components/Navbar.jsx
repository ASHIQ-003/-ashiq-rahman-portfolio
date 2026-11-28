import { useEffect, useState } from "react";
import { navLinks, site } from "../content";

export default function Navbar({ dark, onToggleDark, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border/80 bg-surface/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-mono text-xs font-bold text-brand-fg">
            AR
          </span>
          <span>{site.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((l) => {
            const active = activeSection === l.id;
            return (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-tight transition-colors ${
                  active
                    ? "bg-surface-muted font-semibold text-ink"
                    : "text-ink-muted hover:bg-surface-muted/60 hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.links.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-surface-muted sm:inline-flex"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={onToggleDark}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink-muted transition-colors hover:text-ink"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            title={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {dark ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }))}
            className="hidden h-8 items-center rounded-full border border-border bg-surface-elevated px-2.5 font-mono text-[10px] font-medium text-ink-muted transition-colors hover:text-ink lg:inline-flex"
            title="Open command palette (Ctrl+K)"
          >
            ⌘K
          </button>

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="border-t border-border bg-surface/95 px-4 py-3 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => {
              const active = activeSection === l.id;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm ${
                    active ? "bg-surface-muted font-semibold text-brand" : "text-ink-muted hover:bg-surface-muted"
                  }`}
                >
                  {l.label}
                </a>
              );
            })}
            <a
              href={site.links.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-1 rounded-lg border border-border px-3 py-2 text-sm font-medium text-ink"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}