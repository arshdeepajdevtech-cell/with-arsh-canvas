import { useEffect, useState } from "react";

const links = [
  { href: "#network", label: "Network" },
  { href: "#books", label: "Books" },
  { href: "#music", label: "Music" },
  { href: "#social", label: "Social" },
  { href: "#contact", label: "Contact" },
];

export function Header({ onAbout }: { onAbout: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "glass" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-20 flex items-center justify-between">
          <a href="#top" className="group flex items-center gap-3">
            <span className="w-8 h-px bg-gold transition-all duration-500 group-hover:w-12" />
            <span className="font-display text-xl tracking-tight">
              With <span className="text-gold italic">Arsh</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[11px] uppercase tracking-[0.22em] text-ink-soft hover:text-gold transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button
              onClick={onAbout}
              className="hidden md:inline-flex text-[11px] uppercase tracking-[0.22em] text-ink hover:text-gold transition-colors"
            >
              About
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            >
              <span className="block w-5 h-px bg-ink" />
              <span className="block w-5 h-px bg-ink" />
            </button>
          </div>
        </div>
        <div
          className="h-px bg-gold origin-left"
          style={{ transform: `scaleX(${progress})`, transition: "transform 0.1s linear" }}
        />
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-background transition-all duration-700 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 ambient-glow opacity-50" />
        <div className="relative h-full flex flex-col">
          <div className="h-20 px-6 flex items-center justify-between border-b border-line">
            <span className="font-display text-xl">
              With <span className="text-gold italic">Arsh</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 flex items-center justify-center text-2xl text-ink-soft hover:text-gold"
            >
              ×
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center items-start px-10 gap-6">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-5xl text-ink hover:text-gold transition-colors"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onAbout();
              }}
              className="font-display text-5xl text-ink hover:text-gold transition-colors text-left"
            >
              About Arsh
            </button>
          </nav>
          <div className="p-6 text-[11px] uppercase tracking-[0.22em] text-ink-mute border-t border-line">
            One Mind. Many Journeys.
          </div>
        </div>
      </div>
    </>
  );
}
