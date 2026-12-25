"use client";
import Character from "../world/cast";
import { useLanguagePreference } from "./ExperienceControls";

// Shown over the page while a picture is being painted: Fips is on it.
export default function LoadingSpinner() {
  const [language] = useLanguagePreference();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a1f45]/60 p-4">
      <div role="status" className="flex w-full max-w-sm flex-col items-center overflow-hidden rounded-[1.75rem] bg-[#8fdccb] px-6 pt-8 text-center text-[#2a1f45]">
        <p className="font-display text-3xl font-black">{language === "de" ? "Fips malt gerade ..." : "Fips is painting ..."}</p>
        <p className="mt-1 text-lg">{language === "de" ? "Das dauert ein paar Sekunden." : "This takes a few seconds."}</p>
        <Character name="fips" prop mood="happy" className="mt-5 -mb-3 w-56" />
      </div>
    </div>
  );
}
