"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ConnectAssistants from "../components/ConnectAssistants";
import LoadingSpGeneric from "../components/LoadingSpGeneric";
import SiteHeader from "../components/SiteHeader";
import StoryCard from "../components/StoryCard";
import { useLanguagePreference } from "../components/ExperienceControls";
import Character from "../world/cast";
import Stage from "../world/Stage";
import { sceneFromText } from "../world/story";
import { clearSession, getToken, getUser } from "../utils/auth";
import { fetchMyStories } from "../utils/stories";

const TEXT = {
  de: {
    hello: (name) => (name ? `Hallo ${name}!` : "Hallo!"),
    question: "Was erzählen wir heute?",
    latest: "Zuletzt in deinem Regal",
    features: "So funktioniert es",
    logout: "Abmelden",
    doors: {
      generate: ["Geschichte schreiben", "Eine Idee reicht, Funke macht den Rest."],
      mystories: ["Meine Geschichten", "Sami hat alle deine Bücher dabei."],
      voice: ["Meine Vorlesestimme", "Bring Luna bei, wie du klingst."],
    },
  },
  en: {
    hello: (name) => (name ? `Hello ${name}!` : "Hello!"),
    question: "What shall we tell today?",
    latest: "Latest on your shelf",
    features: "How it works",
    logout: "Log out",
    doors: {
      generate: ["Write a story", "One idea is enough, Funke does the rest."],
      mystories: ["My stories", "Sami carries all your books."],
      voice: ["My reading voice", "Teach Luna how you sound."],
    },
  },
};

const DOORS = [
  { key: "generate", hero: "funke", background: "#ffc24a" },
  { key: "mystories", hero: "sami", background: "#c9b3ff" },
  { key: "voice", hero: "luna", background: "#ffb3bd" },
];

const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);

export default function Dashboard() {
  const router = useRouter();
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const [firstName, setFirstName] = useState("");
  const [stories, setStories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.push("/");
      return;
    }
    // The login lives in browser storage, which is only there after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFirstName(capitalize(getUser()?.displayName?.split(" ")[0] || ""));
    setIsLoading(false);
    // The shelf is a bonus here; /mystories shows an error if loading fails.
    fetchMyStories()
      .then((all) => setStories(all.slice(0, 4)))
      .catch((error) => console.error("Error fetching stories:", error));
  }, [router]);

  const handleLogout = () => {
    clearSession();
    router.push("/");
  };

  if (isLoading) {
    return <LoadingSpGeneric />;
  }

  // The newest story is on stage.
  const latest = stories[0];
  const scene = latest
    ? sceneFromText(latest.prompt || latest.title)
    : { hero: "funke", place: "forest", quest: "star" };

  return (
    <main className="bg-paper text-ink">
      <Stage {...scene} className="min-h-[30rem]! sm:min-h-[max(40rem,46vw)]!" sceneClassName="h-[72%] sm:h-full">
        <SiteHeader home="/dashboard">
          <button type="button" onClick={handleLogout} className="min-h-11 px-1 font-semibold underline-offset-4 hover:underline">
            {t.logout}
          </button>
        </SiteHeader>
        <h1 className="px-4 pt-1 text-center font-display text-[clamp(1.9rem,1.2rem+3vw,3.5rem)] font-black leading-[1.05]">
          {t.hello(firstName)}
          <br className="sm:hidden" /> {t.question}
        </h1>
      </Stage>

      <div>
        <nav className="grid md:grid-cols-3">
          {DOORS.map(({ key, hero, background }) => (
            <Link
              key={key}
              href={`/${key}`}
              className="group flex items-end justify-between gap-2 overflow-hidden pt-5 pl-5 text-[#2a1f45] outline-offset-[-6px] sm:pl-8 md:min-h-60 md:pt-8"
              style={{ background }}
            >
              <span className="self-start pb-6">
                <span className="block font-display text-2xl font-black leading-[1.08] lg:text-3xl">{t.doors[key][0]}</span>
                <span className="mt-2 block max-w-52 text-lg leading-snug">{t.doors[key][1]}</span>
              </span>
              <Character
                name={hero}
                prop
                className="-mb-3 w-32 shrink-0 transition-transform duration-300 group-hover:-translate-y-2 lg:w-44"
              />
            </Link>
          ))}
        </nav>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16">
          {stories.length > 0 && (
            <section aria-labelledby="latest-heading" className="mb-14">
              <h2 id="latest-heading" className="mb-6 font-display text-2xl font-black sm:text-3xl">
                {t.latest}
              </h2>
              <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-x-9 lg:grid-cols-4">
                {stories.map((story) => (
                  <StoryCard key={story._id} story={story} />
                ))}
              </div>
            </section>
          )}
          <div className="rounded-[1.75rem] bg-wash p-6 sm:p-9">
            <ConnectAssistants />
          </div>
          <p className="mt-8 text-center">
            <Link href="/features" className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-4">
              {t.features}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
