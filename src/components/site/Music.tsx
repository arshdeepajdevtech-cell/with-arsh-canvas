import { SiSpotify, SiApplemusic, SiAmazonmusic, SiYoutubemusic } from "react-icons/si";
import { Music2 } from "lucide-react";
import type { ComponentType } from "react";

type Platform = {
  name: string;
  tag: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  accent: string;
};

const platforms: Platform[] = [
  { name: "Spotify", tag: "Verified Artist", href: "https://open.spotify.com/artist/4gVR7tYNeyEIfcUs0iqq3v", Icon: SiSpotify, accent: "#1DB954" },
  { name: "Apple Music", tag: "Artist Profile", href: "https://music.apple.com/us/artist/arsh/1847983268", Icon: SiApplemusic, accent: "#FA2D48" },
  { name: "Amazon Music", tag: "Streaming", href: "https://music.amazon.in/artists/B0FYY23XSQ/arsh", Icon: SiAmazonmusic, accent: "#25D1DA" },
  { name: "JioSaavn", tag: "Featured", href: "https://www.jiosaavn.com/artist/arsh-songs/,BEpW91btC4_", Icon: Music2, accent: "#2BC5B4" },
  { name: "YouTube Music", tag: "Channel", href: "https://music.youtube.com/channel/UCXIldgmmg3up7D07VzVqjUQ", Icon: SiYoutubemusic, accent: "#FF0000" },
];

export function Music() {
  return (
    <section id="music" className="relative py-32 md:py-48 border-t border-line overflow-hidden">
      <div className="absolute inset-0 ambient-glow opacity-30 pointer-events-none" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {platforms.map((p, i) => {
            const { Icon } = p;
            return (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden glass p-8 md:p-10 reveal transition-all duration-700 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* gold border glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(212,168,67,0.35), 0 30px 80px -30px rgba(212,168,67,0.25)" }} />
                {/* accent wash */}
                <div
                  className="absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-1000 pointer-events-none"
                  style={{ background: p.accent }}
                />

                <div className="relative flex items-start justify-between mb-12">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-gold">0{i + 1}</span>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-ink-mute group-hover:text-gold transition-colors">{p.tag}</span>
                </div>

                <div className="relative flex items-end justify-between gap-6">
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl leading-none mb-3 group-hover:text-gold transition-colors duration-500">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-ink-soft">
                      <span>Open</span>
                      <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span>
                    </div>
                  </div>
                  <Icon
                    className="w-12 h-12 md:w-14 md:h-14 text-ink-soft transition-all duration-700 group-hover:scale-110"
                    style={{ color: undefined }}
                  />
                </div>

                <style>{`
                  a:hover svg[data-platform="${p.name}"] { color: ${p.accent}; }
                `}</style>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
