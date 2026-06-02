import { useEffect } from "react";

const sections = [
  {
    title: "The Explorer",
    body: "From the sacred ground of Anandpur Sahib to global horizons — every road, every frame, every lyric is a journey returned to the page.",
  },
  {
    title: "The Soul",
    body: "Poet, singer, storyteller. A voice that listens before it speaks, drawing meaning from silence, weather, and the slow turning of seasons.",
  },
  {
    title: "The Mentor",
    body: "Guiding artists through the business of music with clarity and conviction — helping creators build careers without losing the song.",
  },
];

export function AboutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-[80] transition-all duration-700 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="absolute inset-0 bg-background/90"
        style={{ backdropFilter: "blur(24px)" }}
        onClick={onClose}
      />
      <div className="relative h-full overflow-y-auto">
        <div className="min-h-full flex items-center justify-center py-20 px-6">
          <div className="relative max-w-3xl w-full glass p-10 md:p-16">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 text-ink-soft hover:text-gold text-2xl"
              aria-label="Close about"
            >×</button>
            <div className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">About</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mb-3">
              Arshdeep <span className="italic text-gold">Singh</span>
            </h2>
            <div className="text-sm text-ink-mute uppercase tracking-[0.2em] mb-8">
              Anandpur Sahib · Punjab · India
            </div>
            <p className="text-lg text-ink-soft leading-relaxed mb-12 max-w-2xl">
              Multi-disciplinary creator, published author, singer, music business coach, cinematographer, poet, storyteller, travel vlogger, and mentor.
            </p>
            <div className="space-y-10 mb-12">
              {sections.map((s, i) => (
                <div key={s.title} className="grid grid-cols-12 gap-6 pb-10 border-b border-line last:border-b-0">
                  <div className="col-span-12 sm:col-span-4">
                    <span className="font-mono text-xs text-gold">0{i + 1}</span>
                    <h3 className="font-display text-3xl mt-2">{s.title}</h3>
                  </div>
                  <p className="col-span-12 sm:col-span-8 text-ink-soft leading-relaxed">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
            <blockquote className="font-display italic text-xl md:text-2xl text-ink leading-relaxed border-l-2 border-gold pl-6">
              "With verified artist profiles across major platforms and a growing literary catalog, Arshdeep bridges Punjabi roots with a global digital presence."
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  );
}
