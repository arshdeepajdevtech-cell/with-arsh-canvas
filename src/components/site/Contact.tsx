import { useState } from "react";

const opportunities = [
  "Music Collaborations & Features",
  "Cinematography & Visual Projects",
  "Travel & Brand Campaigns",
  "Writing & Publishing Opportunities",
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/xaqakond", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else setStatus("err");
    } catch {
      setStatus("err");
    }
  }

  return (
    <section id="contact" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] ambient-glow opacity-50 animate-pulse-glow" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        <div className="grid md:grid-cols-12 gap-12 md:gap-20">
          <div className="md:col-span-5 reveal">
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
              <span className="w-10 h-px bg-gold" />
              <span>Contact</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl tracking-[-0.02em] leading-[0.95] mb-10">
              Let's <br/><span className="italic text-gold">Work</span> <br/>Together
            </h2>
            <a
              href="mailto:asalcinema@gmail.com"
              className="group inline-flex items-center gap-3 font-display text-2xl text-ink hover:text-gold transition-colors mb-12"
            >
              asalcinema@gmail.com
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-ink-mute mb-4">Open to</div>
              <ul className="space-y-3">
                {opportunities.map((o) => (
                  <li key={o} className="flex items-center gap-3 text-sm text-ink-soft">
                    <span className="w-1 h-1 rounded-full bg-gold" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="md:col-span-7 reveal space-y-6"
            style={{ transitionDelay: "180ms" }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            <Field label="Subject" name="subject" />
            <Field label="Message" name="message" required textarea />
            <button
              disabled={status === "sending"}
              className="group relative w-full sm:w-auto px-10 py-4 bg-gold text-background text-[11px] uppercase tracking-[0.3em] disabled:opacity-50 overflow-hidden"
            >
              <span className="relative z-10">
                {status === "sending" ? "Sending…" : status === "ok" ? "Sent ✓" : "Send Message"}
              </span>
              <span className="absolute inset-0 bg-gold-soft translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
            {status === "err" && (
              <p className="text-xs text-destructive">Something went wrong. Please try again or email directly.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const cls =
    "w-full bg-transparent border-b border-line py-3 text-ink placeholder:text-ink-mute focus:border-gold outline-none transition-colors";
  return (
    <label className="block group">
      <span className="block text-[10px] uppercase tracking-[0.28em] text-ink-mute mb-2 group-focus-within:text-gold transition-colors">
        {label} {required && <span className="text-gold">*</span>}
      </span>
      {textarea ? (
        <textarea name={name} required={required} rows={5} className={cls} />
      ) : (
        <input type={type} name={name} required={required} className={cls} />
      )}
    </label>
  );
}
