const socials = [
  { name: "Instagram", handle: "@arsh.there", href: "https://www.instagram.com/arsh.there/" },
  { name: "Facebook", handle: "Arshdeep Singh", href: "http://facebook.com/share/16qG4Zzr12/?mibextid=wwXIfr" },
  { name: "Amazon Author", handle: "/author/arshdeep", href: "https://www.amazon.com/author/arshdeep" },
  { name: "LinkedIn", handle: "Arshdeep Singh", href: "https://www.linkedin.com/in/arshdeep-singh-9800a5319" },
];

export function Social() {
  return (
    <section id="social" className="relative py-32 md:py-48 bg-surface/30">
      <div className="absolute inset-0 grain opacity-40" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-20 reveal">
          <div className="flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
            <span className="w-10 h-px bg-gold" />
            <span>Connect</span>
            <span className="w-10 h-px bg-gold" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight">
            Walk the <span className="italic text-gold">Journey</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {socials.map((s, i) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square glass p-8 flex flex-col justify-between overflow-hidden reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/0 to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative flex items-center justify-between">
                <span className="font-mono text-xs text-gold">0{i + 1}</span>
                <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
              </div>
              <div className="relative">
                <div className="font-display text-3xl mb-2 group-hover:text-gold transition-colors">{s.name}</div>
                <div className="text-xs text-ink-soft tracking-wide">{s.handle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
