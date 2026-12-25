"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import StoryCard from "../components/StoryCard";
import Button from "../components/Button";
import LoadingSpGeneric from "../components/LoadingSpGeneric";
import SiteHeader from "../components/SiteHeader";
import { useLanguagePreference } from "../components/ExperienceControls";
import Character from "../world/cast";
import { placeStyle } from "../world/scenes";
import { getToken } from "../utils/auth";
import { deleteStory, fetchMyStories } from "../utils/stories";

const TEXT = {
  de: {
    title: "Meine Geschichten",
    empty: "Samis Regal ist noch leer.",
    emptyHint: "Schreib deine erste Geschichte, dann stellt Sami sie hier hinein.",
    create: "Geschichte erstellen",
    newStory: "Neue Geschichte",
    back: "Übersicht",
    loadFailed: "Deine Geschichten konnten nicht geladen werden.",
    deleted: "Geschichte gelöscht.",
    deleteFailed: "Die Geschichte konnte nicht gelöscht werden.",
  },
  en: {
    title: "My stories",
    empty: "Sami’s shelf is still empty.",
    emptyHint: "Write your first story and Sami will put it here.",
    create: "Create a story",
    newStory: "New story",
    back: "Overview",
    loadFailed: "Your stories could not be loaded.",
    deleted: "Story deleted.",
    deleteFailed: "The story could not be deleted.",
  },
};

export default function MyStories() {
  const router = useRouter();
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const [stories, setStories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const loadStories = async () => {
      if (!getToken()) {
        router.push("/");
        return;
      }

      try {
        setStories(await fetchMyStories());
      } catch (err) {
        console.error("Error fetching stories:", err);
        setLoadError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadStories();
  }, [router]);

  useEffect(() => {
    if (loadError) toast.error(t.loadFailed);
  }, [loadError, t.loadFailed]);

  // Resolves to true when the story is gone, so its card can disappear.
  const handleDelete = async (storyId) => {
    try {
      await deleteStory(storyId);
      setStories((current) => current.filter((story) => story._id !== storyId));
      toast.success(t.deleted);
      return true;
    } catch (err) {
      console.error("Error deleting story:", err);
      toast.error(t.deleteFailed);
      return false;
    }
  };

  if (isLoading) {
    return <LoadingSpGeneric />;
  }

  return (
    <div className="place pb-16" style={placeStyle("town")}>
      <SiteHeader back={{ href: "/dashboard", label: t.back }} />

      <main className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <h1 className="py-6 font-display text-[clamp(2.25rem,1.4rem+3.4vw,4.25rem)] font-black leading-none sm:py-8">
            {t.title}
          </h1>
          <Character name="sami" prop className="-mb-[9px] hidden w-44 shrink-0 sm:block" />
        </div>

        <div className="rounded-[1.75rem] bg-paper p-5 text-ink sm:p-9">
          {stories.length === 0 ? (
            <div className="flex flex-col items-center py-6 text-center">
              <Character name="sami" mood={loadError ? "wow" : "smile"} className="w-52" />
              <p className="mt-6 font-display text-2xl font-black sm:text-3xl">
                {loadError ? t.loadFailed : t.empty}
              </p>
              {!loadError && <p className="mt-2 max-w-sm text-lg leading-snug">{t.emptyHint}</p>}
              <Button href="/generate" className="mt-6">{t.create}</Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 sm:gap-x-9 sm:gap-y-9 lg:grid-cols-4 xl:grid-cols-5">
                {stories.map((story) => (
                  <StoryCard key={story._id} story={story} onDelete={handleDelete} as="h2" />
                ))}
              </div>
              <div className="mt-10 flex justify-center">
                <Button href="/generate">{t.newStory}</Button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
