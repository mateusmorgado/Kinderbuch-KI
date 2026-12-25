"use client";
import Image from "next/image";
import Character from "../world/cast";
import Scene, { placeStyle } from "../world/scenes";
import { sceneFromText } from "../world/story";
import Button from "./Button";
import Icon from "./Icons";
import { useLanguagePreference } from "./ExperienceControls";

const TEXT = {
  de: {
    part: (n) => `Teil ${n}`,
    illustration: (title) => `Illustration zu „${title}“`,
    idea: "Deine Idee:",
    theEnd: "Ende",
    paintTitle: "Fips malt die letzte Szene",
    paintAgainTitle: "Lieber ein anderes Bild?",
    paint: "Bild malen",
    paintAgain: "Neu malen",
    painting: "Fips malt ...",
    delete: "Geschichte löschen",
  },
  en: {
    part: (n) => `Part ${n}`,
    illustration: (title) => `Illustration for “${title}”`,
    idea: "Your idea:",
    theEnd: "The End",
    paintTitle: "Fips paints the last scene",
    paintAgainTitle: "Want a different picture?",
    paint: "Paint a picture",
    paintAgain: "Paint again",
    painting: "Fips is painting ...",
    delete: "Delete story",
  },
};

export const toParagraphs = (text = "") =>
  text
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

// The picture on top of a story: its painted illustration, or the scene our
// characters play for its idea.
export function StoryPicture({ idea, image, alt, still }) {
  if (image) {
    return (
      <Image
        src={image}
        alt={alt}
        width={1024}
        height={768}
        unoptimized
        loading="eager"
        className="aspect-[4/3] w-full rounded-[1.2rem] object-cover"
      />
    );
  }
  const scene = sceneFromText(idea);
  return (
    <div className="aspect-[16/11] overflow-hidden rounded-[1.2rem] ring-1 ring-ink/10 sm:aspect-[2/1]" style={{ ...placeStyle(scene.place), background: "var(--place-sky)" }}>
      <Scene {...scene} still={still} />
    </div>
  );
}

// One story as an open book. Shared by the fresh result and the saved story.
export default function StoryBook({
  title,
  prompt,
  meta,
  sections,
  narrator,
  onPaint,
  isPainting = false,
  onDelete,
  children,
}) {
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const pictures = sections.filter((section) => section.image);
  const cover = pictures[0]?.image;
  const hasPicture = Boolean(sections[sections.length - 1]?.image);
  const showIdea = prompt && !prompt.trim().startsWith(title.trim());

  return (
    <article className="sheet mx-auto max-w-3xl overflow-hidden">
      <div className="p-2.5 sm:p-3">
        <StoryPicture idea={prompt || title} image={cover} alt={t.illustration(title)} />
      </div>

      <div className="px-5 pt-4 pb-9 sm:px-12 sm:pt-7 sm:pb-12">
        <h1 className="break-words font-display text-[clamp(1.9rem,1.4rem+2.4vw,3.25rem)] font-black leading-[1.08] text-balance">
          {title}
        </h1>
        {meta && <p className="mt-3 text-ink/75">{meta}</p>}
        {showIdea && (
          <p className="mt-3 text-lg leading-snug">
            <span className="font-semibold">{t.idea}</span> {prompt}
          </p>
        )}
        <div className="mt-7">{narrator}</div>

        {sections.map((section, index) => (
          <section key={section.id ?? index} className="mt-10">
            {sections.length > 1 && (
              <h2 className="mb-3 font-display text-2xl font-black">{t.part(index + 1)}</h2>
            )}
            {section.image && section.image !== cover && (
              <Image
                src={section.image}
                alt={t.illustration(title)}
                width={1024}
                height={768}
                unoptimized
                className="mb-6 aspect-[4/3] w-full rounded-3xl object-cover"
              />
            )}
            <div className={`story-text break-words ${index === 0 ? "first-letter:float-left first-letter:mr-1.5 first-letter:font-black first-letter:text-[4.2em] first-letter:leading-[0.82] first-letter:text-[light-dark(#d53e27,#ff8c6f)]" : ""}`}>
              {toParagraphs(section.text).map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}

        <p className="mt-10 text-center font-display text-3xl font-black">{t.theEnd}</p>
      </div>

      {onPaint && (
        <div className="flex items-end justify-between gap-4 overflow-hidden bg-[#8fdccb] pt-6 pr-2 pl-5 text-[#2a1f45] sm:pr-10 sm:pl-12">
          <div className="pb-7">
            <p className="font-display text-2xl font-black leading-tight">
              {hasPicture ? t.paintAgainTitle : t.paintTitle}
            </p>
            <Button type="button" size="sm" onClick={onPaint} disabled={isPainting} aria-busy={isPainting} className="mt-4">
              {isPainting ? t.painting : hasPicture ? t.paintAgain : t.paint}
            </Button>
          </div>
          <Character name="fips" prop mood="happy" className="-mb-3 w-32 shrink-0 sm:w-44" />
        </div>
      )}

      <footer className="flex flex-col items-center gap-4 px-5 py-7 sm:px-12">
        {children}
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className="flex min-h-11 items-center gap-2 rounded-xl px-3 font-semibold text-danger underline-offset-4 hover:underline"
          >
            <Icon name="trash" /> {t.delete}
          </button>
        )}
      </footer>
    </article>
  );
}
