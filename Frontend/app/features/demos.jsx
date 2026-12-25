"use client";
import { useEffect, useRef, useState } from "react";
import {
  useLanguagePreference,
  useNightMode,
} from "../components/ExperienceControls";
import Button from "../components/Button";
import Icon from "../components/Icons";
import StoryCard from "../components/StoryCard";
import Character from "../world/cast";
import Scene, { placeStyle } from "../world/scenes";

// Starts animations only once a demo scrolls into view.
export function useInView(options = { threshold: 0.35 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
       
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!query) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(query.matches);
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

const pick = (text, language) => text[language] ?? text.de;

const SAMPLE_STORY = {
  de: "Es war einmal ein kleiner Drache namens Funke, der Angst vor der Dunkelheit hatte. Jede Nacht zählte er die Sterne, bis eines Abends ein Glühwürmchen an sein Fenster klopfte. „Komm mit“, flüsterte es, „die Nacht ist voller Lichter, du musst nur hinsehen.“ Und Funke flog los.",
  en: "Once upon a time there was a little dragon called Funke who was afraid of the dark. Every night he counted the stars, until one evening a firefly tapped on his window. “Come with me,” it whispered, “the night is full of lights, you only have to look.” And Funke flew off.",
};

// Story text appearing word by word, like the real streaming endpoint.
export function StreamingDemo() {
  const [language] = useLanguagePreference();
  const [ref, inView] = useInView();
  const reduced = useReducedMotion();
  const words = pick(SAMPLE_STORY, language).split(" ");
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCount(words.length);
      return;
    }
    setCount(0);
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= words.length) clearInterval(timer);
    }, 85);
    return () => clearInterval(timer);
  }, [inView, reduced, run, words.length]);

  const done = count >= words.length;

  return (
    <div
      ref={ref}
      className="relative min-h-80 font-display text-xl leading-relaxed"
    >
      {words.slice(0, count).map((word, index) => (
        <span key={`${run}-${index}`} className="ink-in">
          {word}{" "}
        </span>
      ))}
      {!done && <span className="quill-cursor" />}
      {done && (
        <button
          type="button"
          onClick={() => setRun((value) => value + 1)}
          className="ml-1 inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 align-middle font-sans text-base font-semibold underline underline-offset-4"
        >
          <Icon name="replay" className="h-4 w-4" /> {language === "en" ? "Replay" : "Nochmal"}
        </button>
      )}
    </div>
  );
}

// A picture that gets its colours from left to right, as if it were painted.
export function IllustrationDemo() {
  const [language] = useLanguagePreference();
  const [ref, inView] = useInView();
  const reduced = useReducedMotion();
  const [isPainted, setIsPainted] = useState(false);

  useEffect(() => {
    if (!inView) return undefined;
    const timer = setTimeout(() => setIsPainted(true), reduced ? 0 : 300);
    return () => clearTimeout(timer);
  }, [inView, reduced]);

  const repaint = () => {
    setIsPainted(false);
    setTimeout(() => setIsPainted(true), 600);
  };
  const scene = { hero: "fips", place: "sea", quest: "star", still: true };

  return (
    <button
      ref={ref}
      type="button"
      onClick={repaint}
      aria-label={language === "en" ? "Paint the picture again" : "Bild nochmal malen"}
      className="relative block aspect-[4/3] w-full overflow-hidden rounded-3xl"
      style={{ ...placeStyle("sea"), background: "#fffdf8" }}
    >
      <span className="absolute inset-0 opacity-45 contrast-75 grayscale">
        <Scene {...scene} />
      </span>
      <span
        className="absolute inset-0"
        style={{
          background: "var(--place-sky)",
          clipPath: isPainted ? "polygon(0 0, 115% 0, 100% 100%, 0 100%)" : "polygon(0 0, 0 0, -15% 100%, 0 100%)",
          transition: isPainted ? "clip-path 2.6s cubic-bezier(0.5, 0, 0.3, 1)" : "clip-path 0.4s",
        }}
      >
        <Scene {...scene} />
      </span>
    </button>
  );
}

const VOICES = [
  { id: "female", name: "Carlotta", label: { de: "Weiblich", en: "Female" } },
  { id: "male", name: "Finn", label: { de: "Männlich", en: "Male" } },
  { id: "mine", name: "Mama", label: { de: "Meine Stimme", en: "My voice" } },
];

// Equaliser bars for the narration feature, with the three voice options.
export function NarrationDemo() {
  const [language] = useLanguagePreference();
  const [voice, setVoice] = useState("female");
  const bars = 30;
  const color = { female: "#d53e27", male: "#137a78", mine: "#7c5ad6" }[voice];

  return (
    <div>
      <Character name="luna" portrait mood="talk" className="mx-auto w-36" />
      <div
        aria-hidden="true"
        className="mt-4 flex h-28 items-center justify-between gap-[3px]"
      >
        {Array.from({ length: bars }, (_, index) => (
          <span
            key={`${voice}-${index}`}
            className="eq-bar w-2 rounded-full"
            style={{
              background: color,
              animationDelay: `${(index * 97) % 900}ms`,
              animationDuration: `${700 + ((index * 131) % 600)}ms`,
              height: `${30 + ((index * 53) % 60)}%`,
            }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={language === "en" ? "Voice" : "Stimme"}>
        {VOICES.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={voice === option.id}
            onClick={() => setVoice(option.id)}
            className={`min-h-11 rounded-xl border-2 px-3.5 font-semibold transition ${
              voice === option.id ? "border-[#2a1f45] bg-[#2a1f45] text-white" : "border-[#2a1f45]/30 hover:border-[#2a1f45]"
            }`}
          >
            {option.name} ({pick(option.label, language)})
          </button>
        ))}
      </div>
    </div>
  );
}

const CHAT = {
  de: {
    ask: "Schreib mir mit Kinderbuch eine Gutenachtgeschichte über eine mutige Schnecke.",
    reply: "Fertig! „Sami, die mutige Schnecke“ liegt mit Bild in deiner Bibliothek.",
  },
  en: {
    ask: "Use Kinderbuch to write a bedtime story about a brave snail.",
    reply: "Done! “Sami the Brave Snail” is in your library, picture included.",
  },
};

// A chat in Claude or ChatGPT calling Kinderbuch's MCP tools.
export function McpDemo() {
  const [language] = useLanguagePreference();
  const [ref, inView] = useInView();
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const text = pick(CHAT, language);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStage(5);
      return;
    }
    const timer = setInterval(() => setStage((value) => (value + 1) % 8), 1100);
    return () => clearInterval(timer);
  }, [inView, reduced]);

  const tool = (name, startAt) =>
    stage >= startAt && (
      <div className="ink-in flex items-center gap-2 self-start rounded-xl bg-[#2a1f45] px-3 py-2 font-mono text-sm text-[#c9f7d4]">
        {stage > startAt ? "✓" : <span className="spin h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent" />}
        <span className="text-white/70">kinderbuch</span> {name}
      </div>
    );

  return (
    <div ref={ref} className="flex min-h-72 flex-col gap-2.5 rounded-3xl bg-[#fffdf8] p-4 text-lg leading-snug text-[#2a1f45]">
      {stage >= 1 && (
        <div className="ink-in max-w-[85%] self-end rounded-2xl rounded-br-md bg-[#137a78] px-4 py-2.5 text-white">
          {text.ask}
        </div>
      )}
      {tool("write_story", 2)}
      {tool("illustrate_story", 3)}
      {stage >= 5 && (
        <div className="ink-in max-w-[85%] self-start rounded-2xl rounded-bl-md bg-[#ece2ff] px-4 py-2.5">
          {text.reply}
        </div>
      )}
    </div>
  );
}

// Real switches: they change the whole app's theme and language.
export function SettingsDemo() {
  const [language, setLanguage] = useLanguagePreference();
  const [isNight, setIsNight] = useNightMode();
  const isGerman = language === "de";

  return (
    <div>
      <div className="aspect-[4/3] overflow-hidden rounded-3xl" style={{ ...placeStyle("town"), background: "var(--place-sky)" }}>
        <Scene hero="sami" place="town" mood={isNight ? "asleep" : "smile"} />
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant="secondary" size="sm" type="button" onClick={() => setIsNight((value) => !value)}>
          <Icon name={isNight ? "sun" : "moon"} />
          {isNight ? (isGerman ? "Zurück zum Tag" : "Back to day") : isGerman ? "Nacht machen" : "Make it night"}
        </Button>
        <Button variant="secondary" size="sm" type="button" onClick={() => setLanguage(isGerman ? "en" : "de")}>
          {isGerman ? "In English" : "Auf Deutsch"}
        </Button>
      </div>
    </div>
  );
}

const BOOKS = {
  de: ["Ein Drache zählt die Sterne im Wald", "Die Schnecke feiert ein Fest im Schnee", "Die Mondkatze kann nicht schlafen"],
  en: ["A dragon counts the stars in the forest", "The snail throws a party in the snow", "The moon cat can’t sleep"],
};

// Three sample books. Their covers are drawn from their titles alone.
export function LibraryDemo() {
  const [language] = useLanguagePreference();
  return (
    <div inert className="grid grid-cols-3 gap-4 sm:gap-6">
      {pick(BOOKS, language).map((title, index) => (
        <StoryCard
          key={index}
          story={{ _id: `demo-${index}`, title, content: [], createdAt: `2026-11-${20 - index * 6}` }}
        />
      ))}
    </div>
  );
}
