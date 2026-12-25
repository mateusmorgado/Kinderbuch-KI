"use client";
import { useEffect, useRef } from "react";
import Character from "../world/cast";
import Button from "./Button";
import { useLanguagePreference } from "./ExperienceControls";

const TEXT = {
  de: {
    confirmTitle: "Geschichte löschen?",
    confirmBody:
      "Die Geschichte und ihre Bilder werden für immer entfernt. Das kann nicht rückgängig gemacht werden.",
    cancel: "Behalten",
    confirm: "Löschen",
    deleting: "Wird gelöscht ...",
  },
  en: {
    confirmTitle: "Delete this story?",
    confirmBody:
      "The story and its pictures will be removed for good. This cannot be undone.",
    cancel: "Keep it",
    confirm: "Delete",
    deleting: "Deleting ...",
  },
};

// Asks before a story is deleted. Escape or a click outside cancels.
// `title` and `body` replace the story wording for other things to delete.
export default function ConfirmDeleteDialog({
  onCancel,
  onConfirm,
  isDeleting,
  title,
  body,
}) {
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape" && !isDeleting) onCancel();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onCancel, isDeleting]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a1f45]/60 p-4"
      onClick={() => !isDeleting && onCancel()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-story-title"
        aria-describedby="delete-story-body"
        className="sheet w-full max-w-sm p-7 text-center"
        onClick={(event) => event.stopPropagation()}
      >
        <Character name="sami" mood="wow" className="mx-auto mb-4 w-32" />
        <h2 id="delete-story-title" className="font-display text-2xl font-black leading-tight">
          {title || t.confirmTitle}
        </h2>
        <p id="delete-story-body" className="mt-2 mb-6 leading-snug">
          {body || t.confirmBody}
        </p>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          <Button ref={cancelRef} variant="secondary" size="sm" type="button" onClick={onCancel} disabled={isDeleting} className="bg-wash!">
            {t.cancel}
          </Button>
          <Button size="sm" type="button" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? t.deleting : t.confirm}
          </Button>
        </div>
      </div>
    </div>
  );
}
