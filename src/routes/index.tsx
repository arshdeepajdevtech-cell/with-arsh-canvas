import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Network } from "@/components/site/Network";
import { Book } from "@/components/site/Book";
import { Music } from "@/components/site/Music";
import { Social } from "@/components/site/Social";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { AboutModal } from "@/components/site/AboutModal";
import { useReveal } from "@/components/site/useReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "With Arsh — One Mind. Many Journeys." },
      {
        name: "description",
        content:
          "The personal world of Arshdeep Singh — author, cinematographer, music coach, travel vlogger, and singer. One mind, many journeys.",
      },
      { property: "og:title", content: "With Arsh — One Mind. Many Journeys." },
      {
        property: "og:description",
        content:
          "Cinematography, music, poetry and travel — the verified creative ecosystem of Arshdeep Singh.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Arshdeep Singh",
          alternateName: "With Arsh",
          jobTitle: [
            "Author",
            "Cinematographer",
            "Music Coach",
            "Travel Vlogger",
            "Singer",
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Anandpur Sahib",
            addressRegion: "Punjab",
            addressCountry: "IN",
          },
          sameAs: [
            "https://www.instagram.com/arsh.there/",
            "https://open.spotify.com/artist/4gVR7tYNeyEIfcUs0iqq3v",
            "https://music.apple.com/us/artist/arsh/1847983268",
            "https://www.amazon.com/author/arshdeep",
            "https://www.linkedin.com/in/arshdeep-singh-9800a5319",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [aboutOpen, setAboutOpen] = useState(false);
  useReveal();

  return (
    <main className="relative bg-background text-foreground">
      <Header onAbout={() => setAboutOpen(true)} />
      <Hero onAbout={() => setAboutOpen(true)} />
      <Network />
      <Book />
      <Music />
      <Social />
      <Contact />
      <Footer />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </main>
  );
}
