"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Icon from "./Icons";

const ExperiencePreferencesContext = createContext(null);

export function ExperiencePreferencesProvider({ children }) {
  const [language, setLanguage] = useState("de");
  const [isNight, setIsNight] = useState(false);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("language");
    if (storedLanguage === "de" || storedLanguage === "en") {
      // Preferences are read after hydration to avoid server/client markup differences.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLanguage(storedLanguage);
    }
    const storedNightMode = window.localStorage.getItem("nightMode");
    setIsNight(storedNightMode === "true");
    setPreferencesLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;

    window.localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language, preferencesLoaded]);

  useEffect(() => {
    if (!preferencesLoaded) return;

    document.documentElement.dataset.theme = isNight ? "night" : "day";
    window.localStorage.setItem("nightMode", String(isNight));
  }, [isNight, preferencesLoaded]);

  return (
    <ExperiencePreferencesContext.Provider
      value={{ language, setLanguage, isNight, setIsNight }}
    >
      {children}
    </ExperiencePreferencesContext.Provider>
  );
}

export function useExperiencePreferences() {
  const preferences = useContext(ExperiencePreferencesContext);
  if (!preferences) {
    throw new Error(
      "useExperiencePreferences must be used inside ExperiencePreferencesProvider",
    );
  }
  return preferences;
}

export function useLanguagePreference() {
  const { language, setLanguage } = useExperiencePreferences();
  return [language, setLanguage];
}

export function useNightMode() {
  const { isNight, setIsNight } = useExperiencePreferences();
  return [isNight, setIsNight];
}

const controlClasses =
  "flex h-11 min-w-11 items-center justify-center rounded-2xl bg-paper px-2.5 text-base font-semibold text-ink " +
  "shadow-[0_3px_0_0_var(--color-paper-edge)] transition active:translate-y-[2px] active:shadow-none";

export default function ExperienceControls() {
  const [language, setLanguage] = useLanguagePreference();
  const [isNight, setIsNight] = useNightMode();
  const isGerman = language === "de";

  const nightLabel = isGerman
    ? isNight ? "Tag einschalten" : "Nacht einschalten"
    : isNight ? "Switch to day" : "Switch to night";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setLanguage(isGerman ? "en" : "de")}
        className={controlClasses}
        lang={isGerman ? "en" : "de"}
        aria-label={isGerman ? "EN, switch to English" : "DE, zu Deutsch wechseln"}
        title={isGerman ? "English" : "Deutsch"}
      >
        {isGerman ? "EN" : "DE"}
      </button>
      <button
        type="button"
        onClick={() => setIsNight((current) => !current)}
        className={controlClasses}
        aria-label={nightLabel}
        title={nightLabel}
      >
        <Icon name={isNight ? "sun" : "moon"} />
      </button>
    </div>
  );
}
