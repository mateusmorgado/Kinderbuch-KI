"use client";
import Character from "../world/cast";

const IDEAS = {
  de: [
    { hero: "fips", label: "Fuchs und Sterne", text: "Ein kleiner Fuchs findet im Wald eine Tür, die direkt zu den Sternen führt." },
    { hero: "funke", label: "Mutiger Drache", text: "Ein schüchterner kleiner Drache lernt in der Winterstadt, dass er mit seinem Feuer seine Freunde wärmen kann." },
    { hero: "luna", label: "Mond-Picknick", text: "Eine Katze lädt alle Freunde zu einem Picknick auf dem Mond ein." },
    { hero: "sami", label: "Schnelle Schnecke", text: "Eine Schnecke segelt über das Meer, weil sie nicht einschlafen kann." },
  ],
  en: [
    { hero: "fips", label: "Fox and stars", text: "A little fox finds a door in the woods that leads straight to the stars." },
    { hero: "funke", label: "Brave dragon", text: "A shy little dragon learns in a snowy town that its fire can keep its friends warm." },
    { hero: "luna", label: "Moon picnic", text: "A cat invites all her friends to a picnic on the moon." },
    { hero: "sami", label: "Speedy snail", text: "A snail sails across the sea because it cannot fall asleep." },
  ],
};

// The sheet for the story idea: a big text field, a few ideas to start from
// and, as `action`, the button that starts the writing.
export default function MagicPrompt({
  id,
  label,
  value,
  onChange,
  onKeyDown,
  language,
  placeholder,
  action,
}) {
  const isGerman = language === "de";
  const ideas = IDEAS[isGerman ? "de" : "en"];

  return (
    <div className="sheet p-3 outline-offset-4 outline-[var(--focus)] has-[textarea:focus-visible]:outline-3 sm:p-4">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        rows={3}
        maxLength={1000}
        className="block w-full resize-none rounded-2xl bg-transparent px-3 py-2 font-display text-[clamp(1.25rem,1rem+1.2vw,1.75rem)] leading-snug outline-none placeholder:text-ink/55"
      />
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={isGerman ? "Ideen zum Ausprobieren" : "Ideas to try"} className="flex gap-1.5">
          {ideas.map((idea) => (
            <button
              key={idea.hero}
              type="button"
              onClick={() => onChange({ target: { value: idea.text } })}
              aria-label={idea.label}
              title={idea.label}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-wash p-1.5 transition hover:-translate-y-1 active:translate-y-0"
            >
              <Character name={idea.hero} portrait className="h-full w-full" />
            </button>
          ))}
        </div>
        {action}
      </div>
    </div>
  );
}
