"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { fetchNarration } from "../utils/stories";
import { getVoice } from "../utils/voice";
import Character from "../world/cast";
import Button from "./Button";
import Icon from "./Icons";
import { useLanguagePreference } from "./ExperienceControls";

const TEXT = {
  de: {
    heading: "Luna liest vor",
    voices: { female: "Erzählerin", male: "Erzähler", mine: "Meine Stimme" },
    recordOwn: "Mit deiner eigenen Stimme vorlesen? Nimm sie hier auf.",
    chooseVoice: "Stimme wählen",
    play: "Vorlesen",
    loading: "Die Stimme macht sich bereit …",
    loadingHint: "Beim ersten Mal dauert das ein paar Sekunden.",
    player: (voice) => `Die Geschichte, vorgelesen: ${voice}`,
  },
  en: {
    heading: "Luna reads aloud",
    voices: { female: "Female voice", male: "Male voice", mine: "My voice" },
    recordOwn: "Want it read in your own voice? Record it here.",
    chooseVoice: "Choose a voice",
    play: "Read aloud",
    loading: "The voice is getting ready …",
    loadingHint: "The first time takes a few seconds.",
    player: (voice) => `The story, read aloud: ${voice}`,
  },
};

const PRESET_VOICES = ["female", "male"];

// Lets the story be read aloud by a female or male ElevenLabs voice, or by
// the user's own cloned voice. Pass `storyId` for a saved story, or `title`
// and `text` for a guest's unsaved one. Each recording is fetched once per
// page visit and kept as a blob URL.
export default function StoryNarrator({ storyId, title, text }) {
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;

  const [voice, setVoice] = useState("female");
  const [audioUrl, setAudioUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // Guests have no saved voice; they get a link to try one instead.
  const [ownVoice, setOwnVoice] = useState(storyId ? undefined : null);
  const urls = useRef({});
  const request = useRef(null);
  const audioRef = useRef(null);

  // Offer "My voice" once we know the user has recorded one.
  useEffect(() => {
    if (!storyId) return undefined;
    let active = true;
    getVoice()
      .then(({ voice: own }) => active && setOwnVoice(own))
      .catch(() => active && setOwnVoice(null));
    return () => {
      active = false;
    };
  }, [storyId]);

  const voices = ownVoice ? [...PRESET_VOICES, "mine"] : PRESET_VOICES;
  const voiceLabel = (option) =>
    option === "mine" ? ownVoice?.name || t.voices.mine : t.voices[option];

  // Free the recordings and stop a running request when leaving the page.
  useEffect(() => {
    const stored = urls.current;
    return () => {
      request.current?.abort();
      Object.values(stored).forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const load = async (nextVoice) => {
    setError(null);
    if (urls.current[nextVoice]) {
      setAudioUrl(urls.current[nextVoice]);
      return;
    }

    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setAudioUrl(null);
    setIsLoading(true);
    try {
      const blob = await fetchNarration({
        storyId,
        title,
        text,
        voice: nextVoice,
        signal: controller.signal,
      });
      urls.current[nextVoice] = URL.createObjectURL(blob);
      if (request.current === controller) setAudioUrl(urls.current[nextVoice]);
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message);
    } finally {
      if (request.current === controller) setIsLoading(false);
    }
  };

  const chooseVoice = (nextVoice) => {
    if (nextVoice === voice) return;
    setVoice(nextVoice);
    // Switching while a recording is shown loads the other voice right away.
    if (audioUrl || isLoading) load(nextVoice);
  };

  // A newly loaded recording starts by itself, since the user asked for it.
  useEffect(() => {
    if (audioUrl) audioRef.current?.play().catch(() => {});
  }, [audioUrl]);

  return (
    <section
      aria-label={t.heading}
      className="flex flex-col gap-x-6 gap-y-3 rounded-3xl bg-wash p-4 sm:flex-row sm:items-center sm:p-5"
    >
      {/* Luna moves her mouth for as long as the recording plays. */}
      <div className="flex items-center gap-4 self-start sm:self-center">
        <Character name="luna" portrait mood={isPlaying ? "talk" : "smile"} className="w-20 shrink-0 sm:w-28" />
        <h2 className="font-display text-xl font-black sm:hidden">{t.heading}</h2>
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="mb-2.5 hidden font-display text-xl font-black sm:block">{t.heading}</h2>
        <div className="flex flex-wrap items-center gap-3">
          <div role="radiogroup" aria-label={t.chooseVoice} className="flex flex-wrap gap-1.5">
            {voices.map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={voice === option}
                onClick={() => chooseVoice(option)}
                className={`min-h-11 rounded-xl border-2 px-3.5 font-semibold transition ${
                  voice === option ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink/60"
                }`}
              >
                {voiceLabel(option)}
              </button>
            ))}
          </div>
          {!audioUrl && !isLoading && (
            <Button type="button" size="sm" onClick={() => load(voice)}>
              <Icon name="play" filled className="h-4 w-4" /> {t.play}
            </Button>
          )}
        </div>

        {isLoading && (
          <div role="status" className="mt-3 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="spin h-5 w-5 shrink-0 rounded-full border-[3px] border-current border-t-transparent"
            />
            <p className="font-semibold">
              {t.loading} <span className="font-normal">{t.loadingHint}</span>
            </p>
          </div>
        )}

        {audioUrl && (
          <audio
            ref={audioRef}
            key={audioUrl}
            src={audioUrl}
            controls
            aria-label={t.player(voiceLabel(voice))}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="mt-3 w-full"
          />
        )}

        {ownVoice === null && (
          <Link href="/voice" className="mt-3 inline-block font-semibold underline decoration-2 underline-offset-4 hover:decoration-4">
            {t.recordOwn}
          </Link>
        )}

        {error && (
          <p role="alert" className="mt-3 font-semibold text-danger">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
