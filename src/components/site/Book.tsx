import bookImg from "@/assets/book.jpg";

export function Book() {
  return (
    <section id="books" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 ambient-glow opacity-50" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        <div className="grid md:grid-cols-12 gap-12 md:gap-20 items-center">
          <div className="md:col-span-5 reveal">
            <div className="relative animate-float">
              <div className="absolute -inset-8 ambient-glow opacity-70" />
              <img
                src={bookImg}
                alt="The Earth and Sky Can Meet"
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
                    The Earth<br/>and Sky<br/>Can Meet
                  </div>
                  <div className="w-8 h-px bg-gold-deep my-3" />
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold-deep">Arshdeep Singh</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 reveal" style={{ transitionDelay: "180ms" }}>
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
              <span className="w-10 h-px bg-gold" />
              <span>Featured Volume · 2024</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl tracking-tight leading-[1] mb-8">
              The Earth <br/>and Sky <span className="italic text-gold">Can Meet</span>
            </h2>
            <p className="text-lg text-ink-soft leading-relaxed mb-8 max-w-xl">
              A poetic literary journey crafted for readers who seek depth, emotion, reflection, and inspiration. Verses that move between silence and sky.
            </p>
            <div className="space-y-3 mb-10 max-w-md">
              {[
                ["Genre", "Poetry · Literary"],
                ["Author", "Arshdeep Singh"],
                ["Publisher", "Independent"],
                ["Format", "Paperback · Kindle"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-xs uppercase tracking-[0.2em] py-3 border-t border-line">
                  <span className="text-ink-mute">{k}</span>
                  <span className="text-ink">{v}</span>
                </div>
              ))}
            </div>
            <a
              href="https://www.amazon.in/dp/B0DF5VZGV4"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-4 px-8 py-4 bg-gold text-background text-[11px] uppercase tracking-[0.28em] hover:bg-gold-soft transition-colors"
            >
              Buy on Amazon
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
