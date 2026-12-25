"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Button from "../components/Button";
import StoryBook, { toParagraphs } from "../components/StoryBook";
import StoryNarrator from "../components/StoryNarrator";
import ConfirmDeleteDialog from "../components/ConfirmDeleteDialog";
import SiteHeader from "../components/SiteHeader";
import { useLanguagePreference } from "../components/ExperienceControls";
import LoadingSpinner from "../components/LoadingSpinner";
import { placeStyle } from "../world/scenes";
import { sceneFromText } from "../world/story";
import { deleteStory, generateStoryImage } from "../utils/stories";

const TEXT = {
  de: {
    opening: "Geschichte wird geöffnet ...",
    fallbackTitle: "Deine Geschichte",
    newStory: "Neue Geschichte",
    imageSaved: "Bild wurde in deiner Bibliothek gespeichert.",
    imageNotSaved: "Das Bild wurde erstellt, konnte aber nicht gespeichert werden.",
    imageFailed: "Bild konnte nicht erstellt werden!",
    loginHint: "Melde dich an, damit deine Geschichten und Bilder in deiner Bibliothek gespeichert werden.",
    anotherStory: "Noch eine Geschichte",
    myStories: "Meine Geschichten",
    login: "Anmelden",
    deleted: "Geschichte gelöscht.",
    deleteFailed: "Die Geschichte konnte nicht gelöscht werden.",
  },
  en: {
    opening: "Opening your story ...",
    fallbackTitle: "Your story",
    newStory: "New story",
    imageSaved: "The picture was saved to your library.",
    imageNotSaved: "The picture was created but could not be saved.",
    imageFailed: "The picture could not be created!",
    loginHint: "Log in so your stories and pictures are saved to your library.",
    anotherStory: "Another story",
    myStories: "My stories",
    login: "Log in",
    deleted: "Story deleted.",
    deleteFailed: "The story could not be deleted.",
  },
};

export default function StoryResultPage() {
  const router = useRouter();
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const [storyData, setStoryData] = useState(null);
  const [storyImage, setStoryImage] = useState("");
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const storedStory = sessionStorage.getItem("generatedStory");
    if (!storedStory) {
      router.replace("/generate");
      return;
    }

    try {
      // Browser storage is only available after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStoryData(JSON.parse(storedStory));
    } catch {
      sessionStorage.removeItem("generatedStory");
      router.replace("/generate");
    }
  }, [router]);

  if (!storyData) {
    return (
      <main className="place flex items-center justify-center px-4 text-center">
        <p className="text-xl">{t.opening}</p>
      </main>
    );
  }

  const storyTitle =
    storyData.prompt.trim().split(/[.!?]/)[0].slice(0, 90) || t.fallbackTitle;
  const paragraphs = toParagraphs(storyData.story);
  const lastParagraph = paragraphs[paragraphs.length - 1] || storyData.story;

  const handleGenerateImage = async () => {
    if (isGeneratingImage) return;

    setIsGeneratingImage(true);
    try {
      const data = await generateStoryImage({
        paragraph: lastParagraph,
        storyId: storyData.storyId,
      });
      setStoryImage(data.image);

      if (data.saved) {
        toast.success(t.imageSaved);
      } else if (storyData.storyId) {
        toast.error(t.imageNotSaved);
      }
    } catch (error) {
      toast.error(error.message || t.imageFailed);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteStory(storyData.storyId);
      sessionStorage.removeItem("generatedStory");
      toast.success(t.deleted);
      router.push("/mystories");
    } catch (error) {
      console.error("Error deleting story:", error);
      toast.error(t.deleteFailed);
      setIsDeleting(false);
      setShowConfirmDialog(false);
    }
  };

  return (
    <div className="place px-4 pb-16" style={placeStyle(sceneFromText(storyData.prompt).place)}>
      {isGeneratingImage && <LoadingSpinner />}
      {showConfirmDialog && (
        <ConfirmDeleteDialog
          isDeleting={isDeleting}
          onCancel={() => setShowConfirmDialog(false)}
          onConfirm={handleConfirmDelete}
        />
      )}
      <div className="-mx-4">
        <SiteHeader back={{ href: "/generate", label: t.newStory }} />
      </div>

      <main className="pt-3">
        <StoryBook
          title={storyTitle}
          prompt={storyData.prompt}
          sections={[{ text: storyData.story, image: storyImage }]}
          narrator={
            <StoryNarrator storyId={storyData.storyId} title={storyTitle} text={storyData.story} />
          }
          onPaint={handleGenerateImage}
          isPainting={isGeneratingImage}
          onDelete={storyData.storyId ? () => setShowConfirmDialog(true) : undefined}
        >
          {!storyData.storyId && <p className="max-w-md text-center">{t.loginHint}</p>}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/generate">{t.anotherStory}</Button>
            <Button variant="secondary" href={storyData.storyId ? "/mystories" : "/login"} className="bg-wash!">
              {storyData.storyId ? t.myStories : t.login}
            </Button>
          </div>
        </StoryBook>
      </main>
    </div>
  );
}
