import heroBg from "@/assets/hero-atmosphere.jpg";

const identities = [
  "Author",
  "Cinematographer",
  "Music Coach",
  "Travel Vlogger",
  "Singer",
  "QA Engineer",
];

export function Hero({ onAbout }: { onAbout: () => void }) {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden grain grain-animated">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1080}
          className="w-full h-full object-cover opacity-60 animate-hero-parallax"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
        <div className="absolute inset-0 vignette" />
      </div>

      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] ambient-glow animate-ambient-drift" />
      <div className="absolute bottom-1/4 -right-40 w-[520px] h-[520px] ambient-glow animate-ambient-drift" style={{ animationDelay: "-7s", animationDuration: "18s" }} />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 pt-40 pb-24 min-h-screen flex flex-col justify-between">
        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-ink-soft">
          <span className="w-10 h-px bg-gold" />
          <span>Est. Punjab · India</span>
        </div>

        <div className="space-y-8">
          <h1 className="font-display leading-[0.85] tracking-[-0.04em]">
            <span className="block text-[clamp(5rem,18vw,18rem)] reveal in">
              WITH
            </span>
            <span className="block text-[clamp(5rem,18vw,18rem)] italic gradient-gold-text reveal in" style={{ transitionDelay: "200ms" }}>
              ARSH
            </span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pt-4">
            <div className="max-w-md">
              <div className="hairline mb-6 max-w-[120px]" />
              <p className="font-display text-2xl md:text-3xl text-ink italic">
                One Mind. <br/>Many Journeys.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 max-w-xl">
              {identities.map((id, i) => (
                <span
                  key={id}
                  className="px-4 py-2 text-[11px] uppercase tracking-[0.2em] border border-line text-ink-soft hover:text-gold hover:border-gold transition-all duration-500"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {id}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-6">
            <button
              onClick={onAbout}
              className="group relative px-8 py-4 bg-gold text-background text-[11px] uppercase tracking-[0.28em] overflow-hidden"
            >
              <span className="relative z-10">About Arsh</span>
              <span className="absolute inset-0 bg-gold-soft translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
            <a
              href="#contact"
              className="group px-8 py-4 border border-line text-[11px] uppercase tracking-[0.28em] text-ink hover:border-gold hover:text-gold transition-all"
            >
              Get in Touch
              <span className="inline-block ml-3 transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-ink-mute pt-12">
          <span>Scroll to enter</span>
          <span className="font-mono">001 / 008</span>
        </div>
      </div>
    </section>
  );
}
