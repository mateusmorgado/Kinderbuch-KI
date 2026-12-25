"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Button from "../components/Button";
import MagicPrompt from "../components/MagicPrompt";
import SiteHeader from "../components/SiteHeader";
import { StoryPicture, toParagraphs } from "../components/StoryBook";
import { useLanguagePreference } from "../components/ExperienceControls";
import Character from "../world/cast";
import { placeStyle } from "../world/scenes";
import Stage from "../world/Stage";
import { sceneFromText, takeIdea } from "../world/story";
import { isLoggedIn, saveStory, streamStory } from "../utils/stories";

// What the stage shows until the idea mentions a hero or a place.
const EMPTY_STAGE = { hero: "funke", place: "forest", quest: null };

const subscribeToNothing = () => () => {};

const TEXT = {
  de: {
    title: "Worum geht es in deiner Geschichte?",
    label: "Deine Geschichtenidee",
    placeholder: "Zum Beispiel: Ein kleiner Fuchs findet im Wald eine Tür zu den Sternen ...",
    create: "Geschichte erstellen",
    writing: "Funke schreibt ...",
    cancel: "Abbrechen",
    emptyPrompt: "Bitte beschreibe deine Geschichte.",
    notSaved: "Die Geschichte konnte nicht gespeichert werden.",
    failed: "Fehler beim Erstellen der Geschichte!",
  },
  en: {
    title: "What is your story about?",
    label: "Your story idea",
    placeholder: "For example: A little fox finds a door to the stars in the woods ...",
    create: "Create story",
    writing: "Funke is writing ...",
    cancel: "Cancel",
    emptyPrompt: "Please describe your story.",
    notSaved: "The story could not be saved.",
    failed: "The story could not be created!",
  },
};

// Shows the story while Gemini writes it, paragraph by paragraph.
function StoryWriting({ t, prompt, text, onCancel }) {
  const endRef = useRef(null);
  const paragraphs = toParagraphs(text);
  const { place } = sceneFromText(prompt);

  useEffect(() => {
    if (paragraphs.length > 0) {
      endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [paragraphs.length]);

  return (
    <div className="place px-4 pb-36" style={placeStyle(place)}>
      <div className="-mx-4">
        <SiteHeader />
      </div>
      <main className="pt-3">
        <article aria-busy="true" className="sheet mx-auto max-w-3xl overflow-hidden">
          <div className="p-2.5 sm:p-3">
            <StoryPicture idea={prompt} />
          </div>
          <div className="min-h-64 px-5 pt-4 pb-10 sm:px-12 sm:pt-7">
            <h1 className="font-display text-[clamp(1.5rem,1.2rem+1.6vw,2.25rem)] font-black leading-[1.12] text-balance">
              {prompt}
            </h1>
            <div aria-live="polite" className="story-text mt-7 break-words">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="ink-in">
                  {paragraph}
                  {index === paragraphs.length - 1 && <span aria-hidden="true" className="quill-cursor" />}
                </p>
              ))}
              {paragraphs.length === 0 && <span aria-hidden="true" className="quill-cursor" />}
            </div>
            <div ref={endRef} className="scroll-mb-32" />
          </div>
        </article>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-20 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-md items-center gap-3 rounded-3xl bg-[#ffc24a] py-2 pr-4 pl-3 text-[#2a1f45] shadow-[0_5px_0_0_#c07f1c]">
          <Character name="funke" prop className="-mt-10 w-24 shrink-0" />
          <p role="status" className="flex-1 font-display text-xl font-black">{t.writing}</p>
          <Button type="button" variant="quiet" size="sm" className="px-1!" onClick={onCancel}>
            {t.cancel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function GeneratePage() {
  const router = useRouter();
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [storyText, setStoryText] = useState("");
  const abortRef = useRef(null);
  // The server renders the Ctrl hint; the client switches to ⌘ on Apple devices.
  const isMac = useSyncExternalStore(
    subscribeToNothing,
    () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent),
    () => false,
  );

  // The logo leads back to the dashboard, or to the landing page for guests.
  const home = useSyncExternalStore(
    subscribeToNothing,
    () => (isLoggedIn() ? "/dashboard" : "/"),
    () => "/",
  );

  // Stop writing when the user leaves the page.
  useEffect(() => () => abortRef.current?.abort(), []);

  // Ctrl+Enter (Cmd+Enter on Mac) submits the story idea.
  const handlePromptKeyDown = (event) => {
    if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey)) return;
    if (event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (!isGenerating && prompt.trim()) {
      event.currentTarget.form?.requestSubmit();
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const writeStory = async (idea) => {
    if (!idea) {
      toast.error(t.emptyPrompt);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setStoryText("");
    setIsGenerating(true);

    try {
      const story = await streamStory({
        prompt: idea,
        onText: setStoryText,
        signal: controller.signal,
      });

      // Logged-in users get the story saved to their library automatically.
      let storyId = null;
      if (isLoggedIn()) {
        try {
          const saved = await saveStory({ prompt: idea, text: story });
          storyId = saved._id;
        } catch {
          toast.error(t.notSaved);
        }
      }

      sessionStorage.setItem(
        "generatedStory",
        JSON.stringify({ prompt: idea, story, storyId }),
      );
      router.push("/story-result");
    } catch (error) {
      if (error.name !== "AbortError") {
        toast.error(error.message || t.failed);
      }
      setIsGenerating(false);
    } finally {
      abortRef.current = null;
    }
  };

  const handleGenerate = (event) => {
    event.preventDefault();
    writeStory(prompt.trim());
  };

  // An idea picked on the landing page is written right away. The timer keeps
  // React's double mount in development from starting it twice.
  useEffect(() => {
    const timer = setTimeout(() => {
      const idea = takeIdea();
      if (!idea) return;
      setPrompt(idea);
      writeStory(idea);
    });
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isGenerating) {
    return (
      <StoryWriting t={t} prompt={prompt.trim()} text={storyText} onCancel={handleCancel} />
    );
  }

  // The stage plays along while the idea is being typed.
  const scene = sceneFromText(prompt, EMPTY_STAGE);

  return (
    <Stage {...scene} prop={scene.hero === "funke" && !scene.quest} className="sm:min-h-[max(100dvh,46rem)]" sceneClassName="h-[56%] sm:h-full">
      <SiteHeader home={home} />
      <main className="mx-auto max-w-3xl px-4 pt-2 pb-[20rem] sm:pt-[2vh]">
        <h1 className="mb-4 text-center font-display text-[clamp(1.75rem,1.2rem+2.4vw,2.75rem)] font-black leading-[1.08] text-balance">
          {t.title}
        </h1>
        <form onSubmit={handleGenerate}>
          <MagicPrompt
            id="story-prompt"
            label={t.label}
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={handlePromptKeyDown}
            language={language}
            placeholder={t.placeholder}
            action={
              <Button type="submit" disabled={!prompt.trim()} title={`${isMac ? "⌘" : "Ctrl"} + Enter`}>
                {t.create}
              </Button>
            }
          />
        </form>
      </main>
    </Stage>
  );
}
