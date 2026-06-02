export function Footer() {
  return (
    <footer className="relative border-t border-line py-16 overflow-hidden">
      <div className="absolute inset-0 grain opacity-30" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        <div className="overflow-hidden marquee-mask mb-12">
          <div className="flex whitespace-nowrap animate-marquee">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex items-center gap-12 pr-12 font-display text-6xl md:text-8xl italic text-ink-mute/40">
                <span>One Mind.</span>
                <span className="text-gold">✦</span>
                <span>Many Journeys.</span>
                <span className="text-gold">✦</span>
                <span>With Arsh.</span>
                <span className="text-gold">✦</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-ink-mute">
          <span>© 2026 With Arsh — All Rights Reserved</span>
          <span>Anandpur Sahib · Punjab · India</span>
        </div>
      </div>
    </footer>
  );
}
