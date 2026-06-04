export function Footer() {
  return (
    <footer className="relative border-t border-line py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 grain opacity-30" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        {/* Mobile: static centered text */}
        <div className="md:hidden flex flex-col items-center gap-3 mb-8">
          <div className="flex items-center gap-3 font-sans font-light text-2xl uppercase tracking-[0.08em] text-ink-mute/30">
            <span>One Mind.</span>
            <span className="text-gold/60 text-lg">✦</span>
            <span>Many Journeys.</span>
          </div>
        </div>

        {/* Desktop: marquee */}
        <div className="hidden md:block overflow-hidden marquee-mask mb-12">
          <div className="flex whitespace-nowrap animate-marquee">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex items-center gap-12 pr-12 font-sans font-light text-5xl md:text-7xl uppercase tracking-[0.08em] text-ink-mute/30">
                <span>One Mind.</span>
                <span className="text-gold/60">✦</span>
                <span>Many Journeys.</span>
                <span className="text-gold/60">✦</span>
                <span>With Arsh.</span>
                <span className="text-gold/60">✦</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4 text-[11px] uppercase tracking-[0.28em] text-ink-mute">
          <span>© 2026 With Arsh</span>
          <span className="hidden md:inline">—</span>
          <span>All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
}
