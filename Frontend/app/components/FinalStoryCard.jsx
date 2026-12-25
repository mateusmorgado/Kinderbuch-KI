"use client";
import { useState } from "react";
import Button from "./Button";
import ConfirmDeleteDialog from "./ConfirmDeleteDialog";
import StoryBook from "./StoryBook";
import StoryNarrator from "./StoryNarrator";
import { useLanguagePreference } from "./ExperienceControls";

const TEXT = {
  de: {
    meta: (date, minutes) => `${date}, ${minutes} Min. Lesezeit`,
    newStory: "Neue Geschichte",
    locale: "de-DE",
  },
  en: {
    meta: (date, minutes) => `${date}, ${minutes} min read`,
    newStory: "New story",
    locale: "en-GB",
  },
};

// A story from the library. With `onGenerateImage`, its picture can be
// created or redone.
export default function FinalStoryCard({
  story,
  onDelete,
  onGenerateImage,
  isGeneratingImage = false,
}) {
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!story) return null;

  const sections = (story.content || []).filter(
    (section) => section.text || section.image,
  );
  const wordCount = sections
    .map((section) => section.text || "")
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.round(wordCount / 150));
  const createdAt = new Date(story.createdAt).toLocaleDateString(t.locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleConfirmDelete = async () => {
    if (!onDelete) return;
    setIsDeleting(true);
    const deleted = await onDelete(story._id);
    if (!deleted) {
      setIsDeleting(false);
      setShowConfirmDialog(false);
    }
  };

  return (
    <>
      {showConfirmDialog && (
        <ConfirmDeleteDialog
          isDeleting={isDeleting}
          onCancel={() => setShowConfirmDialog(false)}
          onConfirm={handleConfirmDelete}
        />
      )}
      <StoryBook
        title={story.title}
        prompt={story.prompt}
        meta={t.meta(createdAt, readingMinutes)}
        sections={sections}
        narrator={story._id && <StoryNarrator storyId={story._id} />}
        onPaint={onGenerateImage}
        isPainting={isGeneratingImage}
        onDelete={() => setShowConfirmDialog(true)}
      >
        <Button href="/generate">{t.newStory}</Button>
      </StoryBook>
    </>
  );
}
