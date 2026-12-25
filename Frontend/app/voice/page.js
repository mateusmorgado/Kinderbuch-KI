"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Button from "../components/Button";
import ConfirmDeleteDialog from "../components/ConfirmDeleteDialog";
import LoadingSpGeneric from "../components/LoadingSpGeneric";
import Icon from "../components/Icons";
import SiteHeader from "../components/SiteHeader";
import { useLanguagePreference } from "../components/ExperienceControls";
import Character from "../world/cast";
import { placeStyle } from "../world/scenes";
import { getToken } from "../utils/auth";
import { cloneVoice, deleteVoice, getVoice, tryVoice } from "../utils/voice";

// ElevenLabs needs at least about half a minute; one to two minutes of calm
// reading gives a much closer voice.
const MIN_SECONDS = 30;
const MAX_SECONDS = 180;
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
// The guest trial reads at most this much of the story (see the backend).
const TRIAL_MAX_CHARS = 3000;

const TEXT = {
  de: {
    back: "Zurück",
    title: "Meine Vorlesestimme",
    intro:
      "Nimm deine Stimme einmal auf, und deine Geschichten werden danach in deiner Stimme vorgelesen, auch wenn du gerade nicht da bist.",
    current: "Deine Stimme",
    since: (date) => `Aufgenommen am ${date}`,
    rerecord: "Neu aufnehmen",
    delete: "Stimme löschen",
    deleteTitle: "Stimme löschen?",
    deleteBody:
      "Die geklonte Stimme und alle damit vorgelesenen Geschichten werden bei uns und bei ElevenLabs gelöscht.",
    deleted: "Deine Stimme wurde gelöscht.",
    step1: "1. Lies diesen Text laut vor",
    tips: "Ruhiger Raum, normaler Abstand zum Mikrofon, mindestens 30 Sekunden, am besten 1 bis 2 Minuten.",
    sample:
      "Es war einmal ein kleiner Igel, der jeden Abend den Sternen gute Nacht sagte. Er kletterte auf seinen Lieblingsstein am Waldrand, schaute in den Himmel und zählte: eins, zwei, drei, ganz viele! Eines Nachts fehlte ein Stern. „Wo bist du denn?“, flüsterte der Igel. Da hörte er ein leises Kichern hinter dem Mond. Der kleine Stern hatte sich versteckt, weil er schüchtern war. „Du musst keine Angst haben“, sagte der Igel freundlich. „Ohne dich ist der Himmel nicht ganz.“ Langsam kam der Stern hervor und leuchtete so hell wie nie zuvor. Seitdem winken sie sich jeden Abend zu, bevor sie einschlafen. Und wenn du ganz genau hinsiehst, kannst du heute Nacht vielleicht auch einen schüchternen Stern entdecken.",
    step2: "2. Aufnehmen",
    start: "Aufnahme starten",
    stop: "Aufnahme beenden",
    again: "Nochmal aufnehmen",
    recording: "Aufnahme läuft",
    tooShort: (s) => `Noch ${s} Sekunden, damit die Stimme gut klingt.`,
    upload: "… oder eine Audiodatei hochladen",
    uploadTooBig: "Die Datei ist größer als 10 MB.",
    noMic: "Das Mikrofon ist nicht verfügbar. Du kannst stattdessen eine Datei hochladen.",
    step3: "3. Name und Einverständnis",
    nameLabel: "Wie soll die Stimme heißen?",
    namePlaceholder: "z. B. Mama, Papa, Oma",
    consent:
      "Das ist meine eigene Stimme, oder die Person auf der Aufnahme hat mir ausdrücklich erlaubt, ihre Stimme zu klonen. Ich weiß, dass die Aufnahme an ElevenLabs gesendet wird, um daraus eine Stimme zu erstellen, und dass ich sie hier jederzeit löschen kann.",
    submit: "Stimme erstellen",
    submitting: "Stimme wird erstellt …",
    created: "Deine Stimme ist fertig! Du findest sie jetzt beim Vorlesen.",
    loadFailed: "Deine Stimme konnte nicht geladen werden.",
    locale: "de-DE",
    trialTitle: "Probier deine eigene Stimme aus",
    trialIntro:
      "Nimm dich kurz auf, und du hörst eine Geschichte in deiner eigenen Stimme, ganz ohne Konto.",
    trialDisclaimerTitle: "Nur zum Ausprobieren, nichts wird behalten",
    trialDisclaimer:
      "Deine Aufnahme wird nur für diese eine Geschichte verwendet. Direkt danach wird die geklonte Stimme bei ElevenLabs wieder gelöscht, und wir speichern weder die Aufnahme noch die Stimme. Mit einem kostenlosen Konto kannst du deine Stimme behalten und jederzeit selbst löschen.",
    trialStory: (title) => `Vorgelesen wird: „${title}“`,
    trialShortened: "Beim Ausprobieren wird der Anfang der Geschichte vorgelesen.",
    trialConsent:
      "Das ist meine eigene Stimme, oder die Person auf der Aufnahme hat mir ausdrücklich erlaubt, ihre Stimme zu klonen. Ich weiß, dass die Aufnahme an ElevenLabs gesendet wird, die Stimme nur für diese eine Geschichte genutzt und danach gelöscht wird.",
    trialStep3: "3. Einverständnis",
    trialSubmit: "Mit meiner Stimme vorlesen",
    trialSubmitting: "Deine Stimme liest gleich vor …",
    trialDone: "So klingt die Geschichte in deiner Stimme. Die Stimme wurde bereits wieder gelöscht.",
    trialRegister: "Stimme behalten: kostenloses Konto erstellen",
    defaultStoryTitle: "Der kleine Igel und der Stern",
  },
  en: {
    back: "Back",
    title: "My reading voice",
    intro:
      "Record your voice once, and your stories can be read aloud in it, even when you are not around.",
    current: "Your voice",
    since: (date) => `Recorded on ${date}`,
    rerecord: "Record again",
    delete: "Delete voice",
    deleteTitle: "Delete this voice?",
    deleteBody:
      "The cloned voice and every story read with it are deleted here and at ElevenLabs.",
    deleted: "Your voice was deleted.",
    step1: "1. Read this text out loud",
    tips: "Quiet room, normal distance to the microphone, at least 30 seconds, ideally 1 to 2 minutes.",
    sample:
      "Once upon a time there was a little hedgehog who said good night to the stars every evening. He climbed onto his favourite stone at the edge of the forest, looked up at the sky and counted: one, two, three, so many! One night a star was missing. “Where are you?” whispered the hedgehog. Then he heard a soft giggle behind the moon. The little star had been hiding because it was shy. “You don't need to be scared,” said the hedgehog kindly. “The sky isn't whole without you.” Slowly the star came out and shone brighter than ever before. Since then they wave to each other every evening before they fall asleep. And if you look very closely tonight, you might spot a shy star too.",
    step2: "2. Record",
    start: "Start recording",
    stop: "Stop recording",
    again: "Record again",
    recording: "Recording",
    tooShort: (s) => `${s} more seconds so the voice sounds right.`,
    upload: "… or upload an audio file",
    uploadTooBig: "The file is larger than 10 MB.",
    noMic: "The microphone is not available. You can upload a file instead.",
    step3: "3. Name and consent",
    nameLabel: "What should the voice be called?",
    namePlaceholder: "e.g. Mum, Dad, Grandma",
    consent:
      "This is my own voice, or the person in the recording has explicitly allowed me to clone their voice. I understand that the recording is sent to ElevenLabs to create the voice, and that I can delete it here at any time.",
    submit: "Create voice",
    submitting: "Creating your voice …",
    created: "Your voice is ready! You can now pick it when a story is read aloud.",
    loadFailed: "Your voice could not be loaded.",
    locale: "en-GB",
    trialTitle: "Try your own voice",
    trialIntro:
      "Record yourself briefly and hear a story in your own voice, no account needed.",
    trialDisclaimerTitle: "Just a try, nothing is kept",
    trialDisclaimer:
      "Your recording is only used for this one story. Right after that, the cloned voice is deleted at ElevenLabs, and we store neither the recording nor the voice. With a free account you can keep your voice and delete it yourself at any time.",
    trialStory: (title) => `Story to be read: “${title}”`,
    trialShortened: "The trial reads the beginning of the story.",
    trialConsent:
      "This is my own voice, or the person in the recording has explicitly allowed me to clone their voice. I understand that the recording is sent to ElevenLabs, and that the voice is only used for this one story and deleted afterwards.",
    trialStep3: "3. Consent",
    trialSubmit: "Read it in my voice",
    trialSubmitting: "Your voice is about to read …",
    trialDone: "This is the story in your voice. The voice has already been deleted.",
    trialRegister: "Keep your voice: create a free account",
    defaultStoryTitle: "The little hedgehog and the star",
  },
};

const cardClass = "sheet p-6 sm:p-9";
const stepClass = "mb-2 font-display text-2xl font-black leading-tight";
const noteClass = "rounded-2xl bg-wash p-5";

// The story for the guest trial: the one just written on /generate, or the
// sample text when there is none. Long stories are cut at a paragraph.
const loadTrialStory = (t) => {
  let story = null;
  try {
    const stored = JSON.parse(sessionStorage.getItem("generatedStory"));
    if (stored?.story) {
      story = {
        title: stored.prompt?.trim().split(/[.!?]/)[0].slice(0, 90) || t.defaultStoryTitle,
        text: stored.story,
      };
    }
  } catch {
    // No story yet; use the sample.
  }
  story = story || { title: t.defaultStoryTitle, text: t.sample };

  if (story.text.length + story.title.length <= TRIAL_MAX_CHARS - 50) return story;
  let text = "";
  for (const paragraph of story.text.split(/\n+/)) {
    if ((text + paragraph).length > TRIAL_MAX_CHARS - story.title.length - 100) break;
    text += `${paragraph}\n`;
  }
  return { ...story, text: text || story.text.slice(0, 2500), shortened: true };
};

const formatTime = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// Records from the microphone with MediaRecorder. Resolves the recording
// as a Blob plus its length in seconds.
function useRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const recorder = useRef(null);
  const timer = useRef(null);

  const stop = useCallback(() => {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }, []);

  const start = useCallback(
    async (onDone) => {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const media = new MediaRecorder(stream);
      recorder.current = media;
      let elapsed = 0;

      media.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      media.onstop = () => {
        clearInterval(timer.current);
        stream.getTracks().forEach((track) => track.stop());
        setIsRecording(false);
        const type = (media.mimeType || "audio/webm").split(";")[0];
        onDone(new Blob(chunks, { type }), elapsed);
      };

      setSeconds(0);
      setIsRecording(true);
      media.start();
      timer.current = setInterval(() => {
        elapsed += 1;
        setSeconds(elapsed);
        if (elapsed >= MAX_SECONDS) stop();
      }, 1000);
    },
    [stop],
  );

  useEffect(
    () => () => {
      clearInterval(timer.current);
      if (recorder.current?.state === "recording") {
        recorder.current.onstop = null;
        recorder.current.stop();
        recorder.current.stream?.getTracks().forEach((track) => track.stop());
      }
    },
    [],
  );

  return { isRecording, seconds, start, stop };
}

export default function VoicePage() {
  const router = useRouter();
  const [language] = useLanguagePreference();
  const t = TEXT[language] || TEXT.de;

  const [isLoading, setIsLoading] = useState(true);
  const [voice, setVoice] = useState(null);
  const [consentVersion, setConsentVersion] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [recording, setRecording] = useState(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [micError, setMicError] = useState(false);
  // Guests get a one-time trial; nothing is saved for them.
  const [isGuest, setIsGuest] = useState(false);
  const [trialStory, setTrialStory] = useState(null);
  const [trialAudioUrl, setTrialAudioUrl] = useState(null);
  const recorder = useRecorder();

  useEffect(() => {
    const guest = !getToken();
    // Login state and the guest's story live in browser storage, which is
    // only available after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsGuest(guest);
    if (guest) setTrialStory(loadTrialStory(t));
    getVoice()
      .then((data) => {
        setVoice(data.voice);
        setConsentVersion(data.consentVersion);
        setShowForm(!data.voice);
      })
      .catch(() => {
        // The saved language may not have reached React state yet.
        const saved = TEXT[window.localStorage.getItem("language")] || t;
        toast.error(saved.loadFailed, { id: "voice-load" });
      })
      .finally(() => setIsLoading(false));
    // Only on the first visit; the language can change without a reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  useEffect(() => () => previewUrl && URL.revokeObjectURL(previewUrl), [previewUrl]);
  useEffect(
    () => () => trialAudioUrl && URL.revokeObjectURL(trialAudioUrl),
    [trialAudioUrl],
  );

  const acceptRecording = (blob, seconds) => {
    setRecording(blob);
    setRecordingSeconds(seconds);
    setPreviewUrl(URL.createObjectURL(blob));
  };

  const startRecording = async () => {
    setMicError(false);
    setRecording(null);
    setPreviewUrl(null);
    try {
      await recorder.start(acceptRecording);
    } catch {
      setMicError(true);
    }
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_UPLOAD_BYTES) {
      toast.error(t.uploadTooBig);
      return;
    }
    // The length of an uploaded file is checked by ElevenLabs.
    acceptRecording(file, MIN_SECONDS);
  };

  const missingSeconds = Math.max(0, MIN_SECONDS - recordingSeconds);
  const canSubmit = recording && missingSeconds === 0 && consent && !isSubmitting;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    setIsSubmitting(true);
    if (isGuest) {
      try {
        const blob = await tryVoice({
          recording,
          consentVersion,
          title: trialStory.title,
          text: trialStory.text,
        });
        setTrialAudioUrl(URL.createObjectURL(blob));
        setConsent(false);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
    try {
      const created = await cloneVoice({ name, recording, consentVersion });
      setVoice(created);
      setShowForm(false);
      setRecording(null);
      setPreviewUrl(null);
      setConsent(false);
      toast.success(t.created);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteVoice();
      setVoice(null);
      setShowForm(true);
      toast.success(t.deleted);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsDeleting(false);
      setShowDelete(false);
    }
  };

  if (isLoading) return <LoadingSpGeneric />;

  return (
    <div className="place px-4 pb-16" style={placeStyle("moon")}>
      {showDelete && (
        <ConfirmDeleteDialog
          title={t.deleteTitle}
          body={t.deleteBody}
          isDeleting={isDeleting}
          onCancel={() => setShowDelete(false)}
          onConfirm={handleDelete}
        />
      )}

      <div className="-mx-4">
        <SiteHeader
          back={{
            href: isGuest ? "/" : "/dashboard",
            label: t.back,
            // Guests come from their story, so take them back to it.
            onClick: (event) => {
              if (!isGuest || window.history.length < 2) return;
              event.preventDefault();
              router.back();
            },
          }}
        />
      </div>

      <main className="mx-auto flex max-w-3xl flex-col gap-6">
        <div className="flex items-end justify-between gap-2 sm:px-9">
          <div className="pt-4 pb-7">
            <h1 className="font-display text-[clamp(2.1rem,1.4rem+3vw,3.75rem)] font-black leading-[1.03] text-balance">
              {isGuest ? t.trialTitle : t.title}
            </h1>
            <p className="mt-3 max-w-md text-lg leading-snug">{isGuest ? t.trialIntro : t.intro}</p>
          </div>
          {/* Luna listens while you record. */}
          <Character
            name="luna"
            prop={!recorder.isRecording}
            mood={recorder.isRecording ? "wow" : trialAudioUrl ? "talk" : "smile"}
            className="-mb-9 w-32 shrink-0 self-end sm:w-56"
          />
        </div>

        {(isGuest || voice) && (
          <section className={`${cardClass} relative`}>
            {isGuest && (
              <div role="note">
                <p className="flex items-center gap-2 text-lg font-semibold">
                  <Icon name="lock" /> {t.trialDisclaimerTitle}
                </p>
                <p className="mt-1.5 leading-relaxed">{t.trialDisclaimer}</p>
              </div>
            )}

            {voice && (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p>{t.current}</p>
                  <p className="font-display text-3xl font-black">{voice.name}</p>
                  <p className="text-ink/75">
                    {t.since(
                      new Date(voice.createdAt).toLocaleDateString(t.locale, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }),
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {!showForm && (
                    <Button type="button" size="sm" onClick={() => setShowForm(true)}>
                      {t.rerecord}
                    </Button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowDelete(true)}
                    className="min-h-11 rounded-xl px-3 font-semibold text-danger underline-offset-4 hover:underline"
                  >
                    {t.delete}
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {showForm && (
          <form onSubmit={handleSubmit} className={`${cardClass} relative flex flex-col gap-9`}>
            <div>
              <h2 className={stepClass}>{t.step1}</h2>
              <p className="mb-4 leading-snug">{t.tips}</p>
              <blockquote tabIndex={0} className={`${noteClass} story-text max-h-72 overflow-y-auto`}>
                {t.sample}
              </blockquote>
            </div>

            <div>
              <h2 className={stepClass}>{t.step2}</h2>
              <div className="flex flex-wrap items-center gap-4">
                {recorder.isRecording ? (
                  <Button type="button" onClick={recorder.stop}>
                    <Icon name="stop" filled /> {t.stop}
                  </Button>
                ) : (
                  <Button type="button" variant={recording ? "secondary" : "primary"} onClick={startRecording} className={recording ? "bg-wash!" : ""}>
                    <Icon name="mic" /> {recording ? t.again : t.start}
                  </Button>
                )}
                {recorder.isRecording && (
                  <p role="status" className="flex items-center gap-2 text-lg font-semibold tabular-nums">
                    <span className="h-3 w-3 animate-pulse rounded-full bg-tomato" />
                    {t.recording} {formatTime(recorder.seconds)} /{" "}
                    {formatTime(MAX_SECONDS)}
                  </p>
                )}
              </div>

              {recorder.isRecording && recorder.seconds < MIN_SECONDS && (
                <p className="mt-3">
                  {t.tooShort(MIN_SECONDS - recorder.seconds)}
                </p>
              )}
              {!recorder.isRecording && recording && missingSeconds > 0 && (
                <p role="alert" className="mt-3 font-semibold text-danger">
                  {t.tooShort(missingSeconds)}
                </p>
              )}
              {micError && (
                <p role="alert" className="mt-3 font-semibold text-danger">
                  {t.noMic}
                </p>
              )}
              {previewUrl && !recorder.isRecording && (
                <audio src={previewUrl} controls className="mt-4 w-full" />
              )}

              <label className="mt-4 inline-block cursor-pointer font-semibold underline decoration-2 underline-offset-4 focus-within:outline-3 focus-within:outline-[var(--focus)] hover:decoration-4">
                {t.upload}
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <h2 className={stepClass}>{isGuest ? t.trialStep3 : t.step3}</h2>
              {isGuest ? (
                trialStory && (
                  <p className="font-semibold">
                    {t.trialStory(trialStory.title)}
                    {trialStory.shortened && (
                      <span className="block font-normal">
                        {t.trialShortened}
                      </span>
                    )}
                  </p>
                )
              ) : (
                <>
                  <label className="mb-1.5 block font-semibold" htmlFor="voice-name">
                    {t.nameLabel}
                  </label>
                  <input
                    id="voice-name"
                    type="text"
                    maxLength={40}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={t.namePlaceholder}
                    className="min-h-13 w-full rounded-xl border-2 border-ink/25 bg-transparent px-4 py-2.5 text-lg placeholder:text-ink/60"
                  />
                </>
              )}
              <label className={`${noteClass} mt-5 flex cursor-pointer items-start gap-3 leading-snug`}>
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-tomato"
                />
                <span>{isGuest ? t.trialConsent : t.consent}</span>
              </label>
            </div>

            <Button
              variant="primary"
              type="submit"
              disabled={!canSubmit}
              className="self-center px-8"
            >
              {isSubmitting
                ? isGuest
                  ? t.trialSubmitting
                  : t.submitting
                : isGuest
                  ? t.trialSubmit
                  : t.submit}
            </Button>

            {trialAudioUrl && (
              <div role="status" className={noteClass}>
                <p className="mb-3 font-semibold">{t.trialDone}</p>
                <audio src={trialAudioUrl} controls autoPlay className="w-full" />
                <div className="mt-4 text-center">
                  <Button variant="secondary" href="/register">
                    {t.trialRegister}
                  </Button>
                </div>
              </div>
            )}
          </form>
        )}
      </main>
    </div>
  );
}
