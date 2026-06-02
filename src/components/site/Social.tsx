import { SiInstagram, SiFacebook } from "react-icons/si";
import { FaLinkedinIn, FaAmazon } from "react-icons/fa";
import type { ComponentType, CSSProperties } from "react";

type Social = {
  name: string;
  handle: string;
  href: string;
  Icon: ComponentType<{ className?: string; style?: CSSProperties }>;
  accent: string;
};

const socials: Social[] = [
  { name: "Instagram", handle: "@arsh.there", href: "https://www.instagram.com/arsh.there/", Icon: SiInstagram, accent: "#E1306C" },
  { name: "Facebook", handle: "Arshdeep Singh", href: "http://facebook.com/share/16qG4Zzr12/?mibextid=wwXIfr", Icon: SiFacebook, accent: "#1877F2" },
  { name: "Amazon Author", handle: "/author/arshdeep", href: "https://www.amazon.com/author/arshdeep", Icon: FaAmazon, accent: "#FF9900" },
  { name: "LinkedIn", handle: "Arshdeep Singh", href: "https://www.linkedin.com/in/arshdeep-singh-9800a5319", Icon: FaLinkedinIn, accent: "#0A66C2" },
];

export function Social() {
  return (
    <section id="social" className="relative py-32 md:py-48 bg-surface/30 overflow-hidden">
      <div className="absolute inset-0 grain opacity-40" />
      <div className="absolute inset-x-0 top-0 h-px hairline" />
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
          <p className="mt-6 text-ink-soft leading-relaxed">
            Follow the unfolding story across every channel — words, frames, conversations and quiet moments in between.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {socials.map((s, i) => {
            const { Icon } = s;
            return (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-[4/5] glass p-7 flex flex-col justify-between overflow-hidden reveal transition-all duration-700 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* accent wash */}
                <div
                  className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-1000 pointer-events-none"
                  style={{ background: s.accent }}
                />
                {/* gold inner border */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(212,168,67,0.35)" }}
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-gold">0{i + 1}</span>
                  <span className="text-gold opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-500">↗</span>
                </div>

                <div className="relative flex justify-center my-6">
                  <div
                    className="relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${s.accent}33, ${s.accent}11 60%, transparent 80%)`,
                      boxShadow: `inset 0 0 0 1px ${s.accent}44`,
                    }}
                  >
                    <Icon
                      className="w-9 h-9 transition-all duration-500 group-hover:scale-110"
                      style={{ color: s.accent }}
                    />
                    <div
                      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      style={{ boxShadow: `0 0 50px ${s.accent}88, inset 0 0 0 1px ${s.accent}99` }}
                    />
                  </div>
                </div>


                <div className="relative text-center">
                  <div className="font-display text-2xl mb-1 group-hover:text-gold transition-colors duration-500">{s.name}</div>
                  <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">{s.handle}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
