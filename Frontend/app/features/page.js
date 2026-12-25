"use client";
import Button from "../components/Button";
import SiteHeader from "../components/SiteHeader";
import { useLanguagePreference } from "../components/ExperienceControls";
import Character from "../world/cast";
import Stage from "../world/Stage";
import {
  IllustrationDemo,
  LibraryDemo,
  McpDemo,
  NarrationDemo,
  SettingsDemo,
  StreamingDemo,
} from "./demos";

const REPO_URL = "https://github.com/mateusmorgado/Kinderbuch-KI";

const pick = (text, language) => text[language] ?? text.de;

const TEXT = {
  title: { de: "Eine Idee rein, ein Buch raus.", en: "One idea in, a book out." },
  intro: {
    de: "Kinderbuch macht aus einem Satz eine illustrierte, vorgelesene Kindergeschichte, mit Gemini, ElevenLabs und einem eigenen MCP-Server für Claude und ChatGPT.",
    en: "Kinderbuch turns one sentence into an illustrated, narrated children's story, using Gemini, ElevenLabs and its own MCP server for Claude and ChatGPT.",
  },
  tryIt: { de: "Jetzt ausprobieren", en: "Try it, no sign-up" },
  source: { de: "Code auf GitHub", en: "Source on GitHub" },
  howTitle: { de: "So hängt alles zusammen", en: "How it fits together" },
  craftTitle: { de: "Worauf ich geachtet habe", en: "What I paid attention to" },
};

const FEATURES = [
  {
    id: "stream",
    background: "#ffc24a",
    title: { de: "Geschichten, live geschrieben", en: "Stories written live" },
    text: {
      de: "Geminis Antwort wird als NDJSON gestreamt und erscheint Wort für Wort.",
      en: "Gemini's answer is streamed as NDJSON and appears word by word.",
    },
    tags: ["Gemini", "Streaming"],
    Demo: StreamingDemo,
  },
  {
    id: "image",
    background: "#8fdccb",
    title: { de: "Ein Bild zu jeder Geschichte", en: "A picture for every story" },
    text: {
      de: "Die KI malt passend zur Geschichte, auch nachträglich für gespeicherte.",
      en: "The AI paints a matching illustration, also later for saved stories.",
    },
    tags: ["Gemini Image", "MongoDB"],
    Demo: IllustrationDemo,
  },
  {
    id: "narrate",
    background: "#ffb3bd",
    title: { de: "Vorgelesen, auch mit deiner Stimme", en: "Read aloud, even in your voice" },
    text: {
      de: "Zwei fertige Stimmen oder ein Klon deiner eigenen aus einer kurzen Aufnahme.",
      en: "Two ready-made voices, or a clone of your own from a short recording.",
    },
    tags: ["ElevenLabs", "Voice cloning"],
    Demo: NarrationDemo,
  },
  {
    id: "mcp",
    background: "#c9b3ff",
    title: { de: "Direkt aus Claude & ChatGPT", en: "Straight from Claude & ChatGPT" },
    text: {
      de: "Ein eigener MCP-Server lässt KI-Assistenten Geschichten schreiben und speichern.",
      en: "A custom MCP server lets AI assistants write and save stories for you.",
    },
    tags: ["MCP", "OAuth 2.1"],
    Demo: McpDemo,
  },
  {
    id: "settings",
    background: "#ffe08a",
    title: { de: "Tag & Nacht, Deutsch & Englisch", en: "Day & night, German & English" },
    text: {
      de: "Nachtmodus und zwei Sprachen für die ganze App. Die Knöpfe sind echt.",
      en: "Night mode and two languages across the whole app. These buttons are real.",
    },
    tags: ["i18n", "Tailwind v4"],
    Demo: SettingsDemo,
  },
  {
    id: "library",
    background: "#ff9f86",
    title: { de: "Deine Bibliothek", en: "Your library" },
    text: {
      de: "Mit Konto werden Geschichten gespeichert und jederzeit wieder gelesen.",
      en: "With an account, stories are saved and can be reread any time.",
    },
    tags: ["JWT", "REST API"],
    Demo: LibraryDemo,
  },
];

const ARCH = {
  clients: [
    { name: "Next.js 16", note: "React 19 · Vercel" },
    { name: "Claude / ChatGPT", note: { de: "über MCP", en: "via MCP" } },
  ],
  api: { name: "Express API", note: "Node · Google Cloud Run" },
  services: [
    { name: "Gemini", note: { de: "Text & Bilder", en: "Text & images" } },
    { name: "ElevenLabs", note: { de: "Stimmen & Klone", en: "Voices & clones" } },
    { name: "MongoDB Atlas", note: { de: "Nutzer, Geschichten, Cache", en: "Users, stories, cache" } },
  ],
};

const CRAFT = [
  { title: { de: "Gezeichnet in Code", en: "Drawn in code" }, text: { de: "Alle Figuren und Orte sind React-Komponenten. Sie blinzeln, schauen dem Mauszeiger nach und wechseln mit der Nacht die Farbe.", en: "Every character and place is a React component. They blink, follow the pointer and change colour at night." } },
  { title: { de: "Jedes Buch hat ein Cover", en: "Every book has a cover" }, text: { de: "Aus den Wörtern einer Idee entsteht sofort eine passende Szene, ganz ohne KI-Aufruf.", en: "The words of an idea pick a matching scene instantly, without an AI call." } },
  { title: { de: "CI bei jedem PR", en: "CI on every PR" }, text: { de: "Jest, Lint und Build über GitHub Actions, über 100 Tests.", en: "Jest, lint and build on GitHub Actions, 100+ tests." } },
  { title: { de: "Kosten im Griff", en: "Costs under control" }, text: { de: "Rate-Limits pro IP und Konto, Vorlesungen und Bilder werden gecacht.", en: "Per-IP and per-account rate limits; narrations and images are cached." } },
  { title: { de: "Sichere Anmeldung", en: "Secure sign-in" }, text: { de: "JWT, bcrypt und OAuth 2.1 mit PKCE; MCP-Tokens haben einen eigenen Schlüssel.", en: "JWT, bcrypt and OAuth 2.1 with PKCE; MCP tokens use their own key." } },
  { title: { de: "Barrierearm & mobil", en: "Accessible & mobile" }, text: { de: "Tastaturbedienung, „reduced motion“ und Safe-Area-Abstände.", en: "Keyboard support, reduced motion and safe-area insets." } },
];

function ArchNode({ node, language, highlight = false }) {
  return (
    <div className={`rounded-2xl px-5 py-4 ${highlight ? "bg-tomato text-white" : "bg-wash"}`}>
      <div className="font-display text-xl font-black leading-tight">{node.name}</div>
      <div>{typeof node.note === "string" ? node.note : pick(node.note, language)}</div>
    </div>
  );
}

// Connects two columns of the diagram: down on phones, across on wide screens.
const Flow = () => (
  <div aria-hidden="true" className="mx-auto h-7 w-1 bg-ink/40 md:h-1 md:w-12" />
);

export default function FeaturesPage() {
  const [language] = useLanguagePreference();
  const t = (key) => pick(TEXT[key], language);

  return (
    <main className="bg-paper text-ink">
      <Stage hero="luna" place="moon" quest="star" className="sm:min-h-[max(100dvh,48rem)]" sceneClassName="h-[60%] sm:h-full">
        <SiteHeader />
        <div className="mx-auto max-w-4xl px-4 pt-3 pb-80 text-center sm:pb-0">
          <h1 className="font-display text-[clamp(2.1rem,1.3rem+3.6vw,4.25rem)] font-black leading-[1.04] text-balance">
            {t("title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-snug text-balance sm:text-xl">{t("intro")}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button href="/generate">{t("tryIt")}</Button>
            <Button variant="secondary" href={REPO_URL} target="_blank" rel="noreferrer">
              {t("source")}
            </Button>
          </div>
        </div>
      </Stage>

      <div>
        {FEATURES.map((feature, index) => (
          <article key={feature.id} id={feature.id} className="text-[#2a1f45]" style={{ background: feature.background }}>
            <div className={`mx-auto grid max-w-6xl items-center gap-x-16 gap-y-8 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-20 ${index % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <h2 className="font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.25rem)] font-black leading-[1.05] text-balance">
                  {pick(feature.title, language)}
                </h2>
                <p className="mt-4 max-w-md text-xl leading-snug">{pick(feature.text, language)}</p>
                <p className="mt-4 font-semibold">{feature.tags.join(", ")}</p>
              </div>
              <div className="min-w-0">
                <feature.Demo />
              </div>
            </div>
          </article>
        ))}

        <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24">
          <h2 id="how-heading" className="mb-8 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.25rem)] font-black leading-[1.05]">
            {t("howTitle")}
          </h2>
          <div className="grid grid-cols-1 items-center md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className="flex flex-col gap-3">
              {ARCH.clients.map((node) => (
                <ArchNode key={node.name} node={node} language={language} />
              ))}
            </div>
            <Flow />
            <ArchNode node={ARCH.api} language={language} highlight />
            <Flow />
            <div className="flex flex-col gap-3">
              {ARCH.services.map((node) => (
                <ArchNode key={node.name} node={node} language={language} />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="craft-heading" className="mx-auto max-w-6xl px-5 pt-8 pb-16 sm:px-8 sm:pb-24">
          <h2 id="craft-heading" className="mb-8 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.25rem)] font-black leading-[1.05]">
            {t("craftTitle")}
          </h2>
          <dl className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {CRAFT.map((item) => (
              <div key={item.title.en}>
                <dt className="font-display text-xl font-black">{pick(item.title, language)}</dt>
                <dd className="mt-1 leading-relaxed">{pick(item.text, language)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <footer className="bg-[#2a1f45] text-[#fff7ea]">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 overflow-hidden px-5 pt-10 sm:px-8">
          <div className="pb-10">
            <Button href="/generate">{t("tryIt")}</Button>
          </div>
          <Character name="funke" prop className="-mb-3 w-40 shrink-0 sm:w-56" />
        </div>
      </footer>
    </main>
  );
}
