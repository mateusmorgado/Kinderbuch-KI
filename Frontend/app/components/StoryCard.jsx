"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Scene, { placeStyle } from "../world/scenes";
import { sceneFromText } from "../world/story";
import ConfirmDeleteDialog from "./ConfirmDeleteDialog";
import Icon from "./Icons";
import { useLanguagePreference } from "./ExperienceControls";

const TEXT = {
  de: { delete: (title) => `„${title}“ löschen`, locale: "de-DE" },
  en: { delete: (title) => `Delete “${title}”`, locale: "en-GB" },
};

// One story as a book: its painted picture on the cover, or the scene our
// characters play for it. With `onDelete` it gets a delete button.
export default function StoryCard({ story, onDelete, as: Heading = "h3" }) {
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const formattedDate = new Date(story.createdAt).toLocaleDateString(t.locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const scene = sceneFromText(story.prompt || story.title);
  // Illustration saved with the story, if any
  const coverImage = story.content.find((section) => section.image)?.image;

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    const deleted = await onDelete(story._id);
    // A deleted card disappears from the list; otherwise close the dialog.
    if (!deleted) {
      setIsDeleting(false);
      setShowConfirmDialog(false);
    }
  };

  return (
    <div className="min-w-0">
      {showConfirmDialog && (
        <ConfirmDeleteDialog
          isDeleting={isDeleting}
          onCancel={() => setShowConfirmDialog(false)}
          onConfirm={handleConfirmDelete}
        />
      )}

      <Link href={`/story/${story._id}`} className="block">
        <div className="book-frame">
          <div className="book flex flex-col" style={placeStyle(scene.place)}>
            <div className="relative z-10 pt-[9%] pr-[7%] pl-[14%]">
              <Heading className="line-clamp-4 font-display text-[9.2cqw] font-black leading-[1.12] break-words hyphens-auto">
                {story.title}
              </Heading>
            </div>
            {coverImage ? (
              <div className="relative mt-auto h-[56%]">
                <Image src={coverImage} alt="" fill sizes="320px" unoptimized className="object-cover" />
              </div>
            ) : (
              <div className="absolute inset-x-0 bottom-0 h-[68%]">
                <Scene {...scene} still />
              </div>
            )}
          </div>
        </div>
      </Link>

      <div className="mt-4 flex min-h-11 items-center justify-between gap-2">
        <p className="text-base">{formattedDate}</p>
        {onDelete && (
          <button
            type="button"
            onClick={() => setShowConfirmDialog(true)}
            aria-label={t.delete(story.title)}
            title={t.delete(story.title)}
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl hover:bg-ink/10"
          >
            <Icon name="trash" />
          </button>
        )}
      </div>
    </div>
  );
}
