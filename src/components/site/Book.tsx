import bookImg from "@/assets/book.jpg";

export function Book() {
  return (
    <section id="books" className="relative py-32 md:py-48 overflow-hidden border-t border-line">
      <div className="absolute inset-0 ambient-glow opacity-40 pointer-events-none" />
      <div className="absolute inset-0 grain opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        {/* Editorial header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28 reveal">
          <div className="flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
            <span className="w-10 h-px bg-gold" />
            <span>Featured Volume · MMXXIV</span>
            <span className="w-10 h-px bg-gold" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95]">
            The Earth and Sky
            <br />
            <span className="italic text-gold">Can Meet</span>
          </h2>
          <p className="mt-8 text-base md:text-lg text-ink-soft leading-relaxed max-w-xl mx-auto">
            A poetic literary journey for readers who seek depth, emotion and reflection — verses that move between silence and sky.
          </p>
        </div>

        {/* Stage */}
        <div className="grid md:grid-cols-12 gap-16 md:gap-12 items-center">
          {/* Left: meta column */}
          <div className="md:col-span-3 reveal order-2 md:order-1" style={{ transitionDelay: "120ms" }}>
            <div className="space-y-6">
              {[
                ["Genre", "Poetry · Literary"],
                ["Author", "Arshdeep Singh"],
                ["Format", "Paperback · Kindle"],
                ["Publisher", "Independent"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-4">
                  <div className="text-[10px] uppercase tracking-[0.32em] text-gold-deep mb-2">{k}</div>
                  <div className="text-sm text-ink">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Center: book stage */}
          <div className="md:col-span-6 reveal order-1 md:order-2">
            <div className="relative mx-auto max-w-md">
              {/* Halo */}
              <div className="absolute -inset-16 ambient-glow opacity-80 animate-pulse-glow pointer-events-none" />
              {/* Pedestal reflection */}
              <div
                className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[70%] h-12 rounded-[100%] blur-2xl opacity-60"
                style={{ background: "radial-gradient(ellipse, rgba(212,168,67,0.45), transparent 70%)" }}
              />
              <div className="relative animate-float">
                <img
                  src={bookImg}
                  alt="The Earth and Sky Can Meet — a poetry collection by Arshdeep Singh"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="relative w-full"
                  style={{ filter: "drop-shadow(var(--shadow-book))" }}
                />
                {/* Faux cover overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[55%] aspect-[3/4] flex flex-col items-center justify-center text-center px-4 rotate-[-8deg] translate-x-[4%]">
                    <div className="text-[9px] uppercase tracking-[0.4em] text-gold-deep mb-3">A Poetry Collection</div>
                    <div className="font-display text-xl md:text-2xl leading-tight text-gold-deep italic">
                      The Earth<br />and Sky<br />Can Meet
                    </div>
                    <div className="w-8 h-px bg-gold-deep my-3" />
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gold-deep">Arshdeep Singh</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: quote + CTAs */}
          <div className="md:col-span-3 reveal order-3" style={{ transitionDelay: "240ms" }}>
            <div className="relative">
              <div className="font-display text-6xl text-gold/40 leading-none mb-2">"</div>
              <p className="font-display italic text-xl md:text-2xl leading-snug text-ink mb-8">
                Where the earth listens, the sky begins to speak.
              </p>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-ink-mute mb-10">
                <span className="w-8 h-px bg-gold" />
                <span>From the collection</span>
              </div>
            </div>
          </div>
        </div>

        {/* Centered CTA row — premium placement */}
        <div className="mt-20 md:mt-28 flex flex-col sm:flex-row items-center justify-center gap-5 reveal" style={{ transitionDelay: "320ms" }}>
          <a
            href="https://www.amazon.in/dp/B0DF5VZGV4"
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex items-center gap-4 px-10 py-5 overflow-hidden"
            style={{ background: "var(--gradient-gold)", color: "var(--background)" }}
          >
            <span className="relative text-[11px] uppercase tracking-[0.32em] font-medium">Buy on Amazon</span>
            <span className="relative transition-transform duration-500 group-hover:translate-x-1">→</span>
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{ background: "linear-gradient(135deg, #f0d78c, #e8c574)" }}
            />
          </a>
          <a
            href="https://www.amazon.in/dp/B0DF5VZGV4"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-4 px-10 py-5 border border-gold/40 text-gold text-[11px] uppercase tracking-[0.32em] hover:border-gold hover:bg-gold/5 transition-all"
          >
            <span>Read a Preview</span>
            <span className="transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
