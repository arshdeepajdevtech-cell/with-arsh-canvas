const platforms = [
  { name: "Spotify", tag: "Verified Artist", href: "https://open.spotify.com/artist/4gVR7tYNeyEIfcUs0iqq3v" },
  { name: "Apple Music", tag: "Artist Profile", href: "https://music.apple.com/us/artist/arsh/1847983268" },
  { name: "Amazon Music", tag: "Streaming", href: "https://music.amazon.in/artists/B0FYY23XSQ/arsh" },
  { name: "JioSaavn", tag: "Featured", href: "https://www.jiosaavn.com/artist/arsh-songs/,BEpW91btC4_" },
  { name: "YouTube Music", tag: "Channel", href: "https://music.youtube.com/channel/UCXIldgmmg3up7D07VzVqjUQ" },
];

export function Music() {
  return (
    <section id="music" className="relative py-32 md:py-48 border-t border-line">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5 reveal">
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
              <span className="w-10 h-px bg-gold" />
              <span>Sonic Worlds</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl tracking-tight leading-[1]">
              Listen <span className="italic text-gold">Everywhere</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 reveal" style={{ transitionDelay: "150ms" }}>
            <p className="text-lg text-ink-soft leading-relaxed">
              A verified artist presence on every major platform — original songs that travel from the foothills of Punjab to global playlists.
            </p>
          </div>
        </div>

        <div className="border-t border-line">
          {platforms.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between py-8 md:py-10 border-b border-line hover:bg-surface/40 transition-colors reveal px-2"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-8 md:gap-16">
                <span className="font-mono text-xs text-gold w-8">0{i + 1}</span>
                <h3 className="font-display text-3xl md:text-5xl group-hover:text-gold transition-colors group-hover:translate-x-2 duration-500">
                  {p.name}
                </h3>
              </div>
              <div className="flex items-center gap-6">
                <span className="hidden md:inline text-[10px] uppercase tracking-[0.3em] text-ink-mute">{p.tag}</span>
                <span className="text-gold text-2xl transition-transform group-hover:rotate-45 duration-500">↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
