"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "./components/Button";
import Icon from "./components/Icons";
import SiteHeader from "./components/SiteHeader";
import { useLanguagePreference } from "./components/ExperienceControls";
import { getToken } from "./utils/auth";
import Character from "./world/cast";
import Stage from "./world/Stage";
import { nextIdea, passIdea, sentence, sentenceParts, shuffleIdea } from "./world/story";

const REPO_URL = "https://github.com/mateusmorgado/Kinderbuch-KI";

const contributors = [
  { name: "Mateus Morgado", href: "https://github.com/mateusmorgado" },
  { name: "jpg344", href: "https://github.com/jpg344" },
  { name: "Rosa Chapoteau", href: "https://github.com/XRayhanna" },
  {
    name: "Koray Goekalp",
    href: "https://github.com/search?q=Koray+Goekalp&type=users",
  },
  { name: "kogo1011", href: "https://github.com/kogo1011" },
  { name: "Rene", href: "https://github.com/renapEvil" },
];

const TEXT = {
  de: {
    lead: "Aus einem Satz wird eine Geschichte mit Bild und Stimme. Tipp auf ein Wort.",
    change: { hero: "Held ändern", quest: "Handlung ändern", place: "Ort ändern" },
    write: "Diese Geschichte schreiben",
    shuffle: "Würfeln",
    own: "Eigene Idee",
    login: "Anmelden",
    register: "Konto erstellen",
    features: "So funktioniert es",
    crewTitle: "Vier Freunde machen dein Buch",
    crew: {
      funke: ["Funke schreibt", "Du siehst jedes Wort in dem Moment, in dem es entsteht."],
      fips: ["Fips malt", "Zu jeder Geschichte gibt es auf Wunsch ein eigenes Bild."],
      luna: ["Luna liest vor", "Mit ihrer Stimme oder mit deiner, nach einer kurzen Aufnahme."],
      sami: ["Sami passt auf", "Mit einem Konto bleibt jedes Buch in deiner Bibliothek."],
    },
    techTitle: "Neugierig, was dahintersteckt?",
    tech: "Next.js und React vorne, eine Express-API auf Google Cloud Run, Gemini für Text und Bild, ElevenLabs für die Stimmen und ein eigener MCP-Server, damit Claude und ChatGPT mitschreiben können. Alle Figuren und Orte sind Code, keine Bilddateien.",
    techLink: "Technik ansehen",
    source: "Code auf GitHub",
    contributors: "Mitwirkende",
  },
  en: {
    lead: "One sentence becomes a story with a picture and a voice. Tap a word.",
    change: { hero: "Change the hero", quest: "Change what happens", place: "Change the place" },
    write: "Write this story",
    shuffle: "Shuffle",
    own: "My own idea",
    login: "Log in",
    register: "Create an account",
    features: "How it works",
    crewTitle: "Four friends make your book",
    crew: {
      funke: ["Funke writes", "You see every word the moment it is written."],
      fips: ["Fips paints", "Any story can get a picture of its own."],
      luna: ["Luna reads aloud", "In her voice, or in yours after a short recording."],
      sami: ["Sami keeps watch", "With an account, every book stays in your library."],
    },
    techTitle: "Curious how it’s built?",
    tech: "Next.js and React in front, an Express API on Google Cloud Run, Gemini for text and pictures, ElevenLabs for the voices, and a custom MCP server so Claude and ChatGPT can write along. Every character and place is code, not an image file.",
    techLink: "See the engineering",
    source: "Source on GitHub",
    contributors: "Contributors",
  },
};

const TILES = {
  hero: { "--tile": "#d53e27", "--tile-edge": "#8f2414", "--tile-ink": "#fff" },
  quest: { "--tile": "#ffd45e", "--tile-edge": "#d9962a", "--tile-ink": "#2a1f45" },
  place: { "--tile": "#137a78", "--tile-edge": "#0a4b52", "--tile-ink": "#fff" },
};
const TILTS = ["-1.4deg", "1.2deg", "-0.6deg", "1deg"];

const CREW = [
  { name: "funke", background: "#ffc24a" },
  { name: "fips", background: "#8fdccb" },
  { name: "luna", background: "#ffb3bd" },
  { name: "sami", background: "#c9b3ff" },
];

export default function Home() {
  const router = useRouter();
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const [idea, setIdea] = useState({ hero: "funke", place: "forest", quest: "star" });

  useEffect(() => {
    // Logged-in users go straight to their dashboard
    if (getToken()) {
      router.push("/dashboard");
    }
  }, [router]);

  const writeStory = () => {
    passIdea(sentence(idea, language));
    router.push("/generate");
  };

  return (
    <main>
      <Stage {...idea} className="flex flex-col sm:min-h-[max(100dvh,46rem)]">
        <SiteHeader>
          <Link href="/features" className="hidden font-semibold underline-offset-4 hover:underline md:inline">
            {t.features}
          </Link>
          <Link href="/login" className="px-1 font-semibold underline-offset-4 hover:underline">
            {t.login}
          </Link>
        </SiteHeader>

        <div className="mx-auto max-w-6xl px-4 pt-3 pb-[21rem] text-center sm:pt-[2vh]">
          <p className="mx-auto mb-5 max-w-md text-balance text-lg leading-snug sm:max-w-none sm:text-xl">{t.lead}</p>

          <h1
            className="flex flex-wrap justify-center gap-x-2 gap-y-2.5 font-display text-[clamp(1.7rem,min(1rem+3.1vw,6.2vh),3.4rem)] font-black sm:gap-x-3 sm:gap-y-4"
            aria-label={sentence(idea, language)}
          >
            {sentenceParts(idea, language).map((part, index) => (
              <button
                key={index}
                type="button"
                className="tile"
                style={{ ...TILES[part.slot], "--tilt": TILTS[index] }}
                onClick={() => setIdea((current) => nextIdea(current, part.slot))}
                aria-label={`${t.change[part.slot]}: ${part.text}`}
              >
                <span key={part.text}>{part.text}</span>
              </button>
            ))}
          </h1>
          <p className="sr-only" role="status">{sentence(idea, language)}</p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
            <Button onClick={writeStory}>{t.write}</Button>
            <Button
              variant="secondary"
              onClick={() => setIdea((current) => shuffleIdea(current))}
              aria-label={t.shuffle}
              title={t.shuffle}
              className="px-3.5!"
            >
              <Icon name="shuffle" className="h-6 w-6" />
            </Button>
            <Button variant="secondary" href="/generate">{t.own}</Button>
          </div>
        </div>
      </Stage>

      <section aria-labelledby="crew-heading" className="bg-paper text-ink">
        <h2 id="crew-heading" className="mx-auto max-w-4xl px-4 py-12 text-center font-display text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] font-black leading-[1.05] text-balance sm:py-16">
          {t.crewTitle}
        </h2>
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {CREW.map(({ name, background }) => (
            <li
              key={name}
              className="group flex flex-col items-center justify-between gap-6 overflow-hidden px-3 pt-8 text-center text-[#2a1f45] sm:px-6 sm:pt-9"
              style={{ background }}
            >
              <div>
                <h3 className="font-display text-2xl font-black leading-tight sm:text-3xl">{t.crew[name][0]}</h3>
                <p className="mx-auto mt-2 max-w-60 text-base leading-snug sm:text-lg">{t.crew[name][1]}</p>
              </div>
              <Character
                name={name}
                prop
                mood={name === "luna" ? "talk" : name === "fips" ? "happy" : "smile"}
                className="-mb-3 w-40 transition-transform duration-300 group-hover:-translate-y-3 sm:w-56 lg:w-64"
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tech-heading" className="bg-[#2a1f45] text-[#fff7ea]">
        <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-6 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1fr_1.25fr]">
          <h2 id="tech-heading" className="font-display text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] font-black leading-[1.05] text-balance">
            {t.techTitle}
          </h2>
          <div>
            <p className="max-w-[62ch] text-lg leading-relaxed">{t.tech}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/features">{t.techLink}</Button>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="py-2 text-lg font-semibold underline decoration-2 underline-offset-4 hover:decoration-4">
                {t.source}
              </a>
            </div>
          </div>
        </div>
        <footer className="mx-auto max-w-6xl px-5 pb-[max(2rem,env(safe-area-inset-bottom))] text-base sm:px-8">
          <div className="flex flex-col gap-x-10 gap-y-3 border-t-2 border-white/20 pt-6 sm:flex-row sm:justify-between">
            <p>
              {t.contributors}:{" "}
              {contributors.map((contributor, index) => (
                <span key={contributor.name}>
                  {index > 0 && ", "}
                  <a
                    href={contributor.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-offset-4 hover:underline"
                    aria-label={`${contributor.name} (GitHub)`}
                  >
                    {contributor.name}
                  </a>
                </span>
              ))}
            </p>
            <p className="flex shrink-0 gap-5 font-semibold">
              <Link href="/register" className="underline-offset-4 hover:underline">{t.register}</Link>
              <Link href="/login" className="underline-offset-4 hover:underline">{t.login}</Link>
            </p>
          </div>
        </footer>
      </section>
    </main>
  );
}
