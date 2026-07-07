import { useEffect, useState } from "react";
import { navLinks, site } from "../content";

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Only show the absolute core links for a minimalist, premium feel
  const coreLinks = navLinks.filter(l => 
    ["projects", "stack", "experience"].includes(l.id)
  );

  return (
    <header
      className={`fixed top-0 sm:top-6 left-0 sm:left-1/2 sm:-translate-x-1/2 z-50 w-full sm:w-[90%] max-w-2xl transition-all duration-500 ${
        scrolled
          ? "sm:rounded-full border-b sm:border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl shadow-2xl py-3"
          : "border-transparent bg-transparent py-6"
      }`}
    >
      <div className="flex items-center justify-between px-6">
        
        {/* Logo */}
        <a
          href="#top"
          className="group flex flex-shrink-0 items-center gap-3 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-[#0a0a0a] shadow-sm">
            AR
          </span>
          <span className="hidden sm:inline">
            Ashiq Rahman
          </span>
        </a>

        {/* Minimalist Nav Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {coreLinks.map((l) => {
            const active = activeSection === l.id;
            return (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? "bg-white/10 text-ink"
                    : "text-ink-muted hover:text-ink hover:bg-white/5"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        {/* Utilities */}
        <div className="flex items-center gap-4">
          <kbd
            className="hidden sm:flex cursor-pointer select-none items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-ink-muted transition-colors hover:text-ink hover:border-white/20 uppercase"
            title="Command palette (Ctrl+K)"
            onClick={() => {
              const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true });
              window.dispatchEvent(event);
            }}
          >
            ⌘K
          </kbd>
        </div>

      </div>
    </header>
  );
}
