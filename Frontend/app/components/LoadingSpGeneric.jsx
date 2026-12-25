"use client";
import Character from "../world/cast";
import { useLanguagePreference } from "./ExperienceControls";

// A whole page is loading: Sami is on the way.
export default function LoadingSpGeneric() {
  const [language] = useLanguagePreference();

  return (
    <div className="place flex items-center justify-center p-4">
      <div role="status" className="text-center">
        <Character name="sami" prop className="mx-auto w-52" />
        <p className="mt-4 font-display text-2xl font-black">
          {language === "de" ? "Sami holt deine Bücher ..." : "Sami is fetching your books ..."}
        </p>
      </div>
    </div>
  );
}
