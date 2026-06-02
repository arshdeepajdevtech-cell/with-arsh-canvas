import { useState } from "react";
import createImg from "@/assets/card-create.jpg";
import learnImg from "@/assets/card-learn.jpg";
import exploreImg from "@/assets/card-explore.jpg";

type Brand = {
  id: string;
  index: string;
  name: string;
  theme: string;
  image: string;
  socials: { label: string; href: string }[];
};

const brands: Brand[] = [
  {
    id: "create",
    index: "I",
    name: "Create with Arsh",
    theme: "Cinematography · Visual Storytelling · Writings · Shayari",
    image: createImg,
    socials: [
      { label: "YouTube", href: "https://www.youtube.com/@createwitharsh0" },
      { label: "Instagram", href: "https://www.instagram.com/arsh.there/" },
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61580211641677" },
    ],
  },
  {
    id: "learn",
    index: "II",
    name: "Learn with Arsh",
    theme: "Music Business Education",
    image: learnImg,
    socials: [
      { label: "YouTube", href: "https://www.youtube.com/@learnwitharsh0" },
      { label: "Instagram", href: "https://www.instagram.com/learnwitharsh0/" },
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61563727393354" },
    ],
  },
  {
    id: "explore",
    index: "III",
    name: "Explore with Arsh",
    theme: "Travel Vlogging · Global Experiences",
    image: exploreImg,
    socials: [
      { label: "YouTube", href: "https://www.youtube.com/@explorewitharsh0" },
      { label: "Instagram", href: "https://www.instagram.com/explorewitharsh0/" },
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61588675741450" },
    ],
  },
];

export function Network() {
  const [active, setActive] = useState<Brand | null>(null);

  return (
    <section id="network" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between mb-20 reveal">
          <div>
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
              <span className="w-10 h-px bg-gold" />
              <span>The Ecosystem</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl tracking-tight">
              Our <span className="italic text-gold">Network</span>
            </h2>
          </div>
          <p className="hidden md:block max-w-sm text-ink-soft text-sm leading-relaxed">
            Three worlds. One voice. Each brand carries a distinct rhythm — connected by craft, curiosity, and the long road of becoming.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {brands.map((b, i) => (
            <button
              key={b.id}
              onClick={() => setActive(b)}
              className="group relative aspect-[3/4] overflow-hidden text-left reveal"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <img
                src={b.image}
                alt={b.name}
                width={896}
                height={1216}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
              <div className="absolute inset-0 grain opacity-50" />
              <div className="relative h-full flex flex-col justify-between p-8">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em]">
                  <span className="font-mono text-gold">{b.index}</span>
                  <span className="text-ink-mute">Brand</span>
                </div>
                <div>
                  <h3 className="font-display text-3xl md:text-4xl leading-tight mb-3 group-hover:text-gold transition-colors duration-500">
                    {b.name}
                  </h3>
                  <p className="text-xs text-ink-soft leading-relaxed mb-6 max-w-[260px]">
                    {b.theme}
                  </p>
                  <span className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold">
                    <span className="w-6 h-px bg-gold transition-all group-hover:w-12" />
                    Enter Platform
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      <div
        className={`fixed inset-0 z-[70] flex items-center justify-center px-6 transition-all duration-500 ${
          active ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-background/85"
          style={{ backdropFilter: "blur(16px)" }}
          onClick={() => setActive(null)}
        />
        {active && (
          <div className="relative glass max-w-lg w-full p-10 animate-[fade-in_0.5s_ease-out]">
            <button
              onClick={() => setActive(null)}
              className="absolute top-4 right-4 w-8 h-8 text-ink-soft hover:text-gold text-xl"
              aria-label="Close"
            >×</button>
            <div className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3 font-mono">{active.index} · Platform</div>
            <h3 className="font-display text-4xl mb-2">{active.name}</h3>
            <p className="text-sm text-ink-soft mb-8">{active.theme}</p>
            <div className="space-y-px">
              {active.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 border-t border-line hover:border-gold transition-colors"
                >
                  <span className="text-sm uppercase tracking-[0.2em] group-hover:text-gold transition-colors">{s.label}</span>
                  <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
