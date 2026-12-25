// The little story kit behind the landing page: a hero, a place and something
// that happens make one sentence, and the same three choices make the picture.
// `sceneFromText` goes the other way and finds a picture for any story idea.

export const HEROES = ["funke", "fips", "luna", "sami"];
export const PLACES = ["forest", "moon", "sea", "town"];
export const QUESTS = ["star", "door", "party", "sleep"];

const WORDS = {
  de: {
    funke: "Ein kleiner Drache",
    fips: "Ein frecher Fuchs",
    luna: "Eine müde Mondkatze",
    sami: "Eine mutige Schnecke",
    forest: "im Zauberwald",
    moon: "auf dem Mond",
    sea: "auf hoher See",
    town: "in der Winterstadt",
    // German puts the verb before the place and the rest after it.
    star: ["findet", "einen verlorenen Stern"],
    door: ["entdeckt", "eine geheime Tür"],
    party: ["feiert", "ein riesiges Fest"],
    sleep: ["kann", "einfach nicht einschlafen"],
  },
  en: {
    funke: "A little dragon",
    fips: "A cheeky fox",
    luna: "A sleepy moon cat",
    sami: "A brave snail",
    forest: "in the magic forest",
    moon: "on the moon",
    sea: "out at sea",
    town: "in the snowy town",
    star: "finds a lost star",
    door: "finds a secret door",
    party: "throws a huge party",
    sleep: "just can’t fall asleep",
  },
};

// The sentence as parts, so each one can be a button for its own choice.
export function sentenceParts({ hero, place, quest }, language) {
  const words = WORDS[language] || WORDS.de;
  if (language === "en") {
    return [
      { slot: "hero", text: words[hero] },
      { slot: "quest", text: words[quest] },
      { slot: "place", text: words[place] },
    ];
  }
  const [verb, rest] = words[quest];
  return [
    { slot: "hero", text: words[hero] },
    { slot: "quest", text: verb },
    { slot: "place", text: words[place] },
    { slot: "quest", text: rest },
  ];
}

export const sentence = (idea, language) =>
  `${sentenceParts(idea, language).map((part) => part.text).join(" ")}.`;

const OPTIONS = { hero: HEROES, place: PLACES, quest: QUESTS };

export function nextIdea(idea, slot) {
  const options = OPTIONS[slot];
  const next = options[(options.indexOf(idea[slot]) + 1) % options.length];
  return { ...idea, [slot]: next };
}

// A new random idea in which all three parts change.
export function shuffleIdea(idea, random = Math.random) {
  const other = (slot) => {
    const options = OPTIONS[slot].filter((option) => option !== idea[slot]);
    return options[Math.floor(random() * options.length)];
  };
  return { hero: other("hero"), place: other("place"), quest: other("quest") };
}

const CLUES = {
  hero: {
    funke: /drache|dragon|dino|feuer|fire|funke|spark/,
    fips: /fuchs|füchs|fox|hund|dog|bär|bear|wolf|eichh|squirrel|löwe|lion|tiger/,
    luna: /katze|kater|kätz|cat\b|kitten|eule|owl|hase|rabbit|bunny|maus|mouse/,
    sami: /schneck|snail|schildkr|turtle|tortoise|wurm|worm|käfer|beetle|igel|hedgehog/,
  },
  place: {
    moon: /mond(?!katze)|moon(?! cat)|weltraum|weltall|space|rakete|rocket|planet|astronaut|galax/,
    sea: /meer|\bsee\b|ozean|ocean|\bsea\b|schiff|ship|boot|boat|insel|island|pirat|wal\b|whale|fisch|fish|strand|beach/,
    town: /stadt|town|city|schnee|snow|winter|haus\b|house|dorf|village|weihnacht|christmas|straße|street|schule|school/,
    forest: /wald|wäld|forest|wood|baum|bäum|tree|garten|garden|wiese|meadow|pilz|mushroom/,
  },
  quest: {
    door: /\btür|door|geheim|secret|schlüssel|key\b|höhle|cave|schatz|treasure|portal/,
    party: /\bfest\b|\bparty|feier|celebrat|geburtstag|birthday|picknick|picnic|tanz|dance|freunde|friends/,
    sleep: /schlaf|sleep(?!y)|traum|träum|dream|gute nacht|good night|\bbett|\bbed\b|angst|afraid|scared/,
    star: /stern|star\b|stars\b|licht|light|glühw|firefl|wunsch|wish/,
  },
};

// Small stable hash, so an idea without clues still always gets its picture.
const hash = (text) =>
  [...text].reduce((sum, char) => (sum * 31 + char.codePointAt(0)) >>> 0, 7);

// The earliest clue wins: "a fox meets a dragon" is about the fox.
const findClue = (text, clues) => {
  let best = null;
  for (const [key, pattern] of Object.entries(clues)) {
    const index = text.search(pattern);
    if (index >= 0 && (best === null || index < best.index)) best = { key, index };
  }
  return best?.key;
};

// `fallback` replaces the hash where there is no clue. The live preview on
// /generate uses it, so the picture doesn't jump with every letter.
export function sceneFromText(text = "", fallback) {
  const lower = text.toLowerCase().trim();
  const seed = hash(lower);
  return {
    hero: findClue(lower, CLUES.hero) || (fallback ? fallback.hero : HEROES[seed % 4]),
    place: findClue(lower, CLUES.place) || (fallback ? fallback.place : PLACES[(seed >>> 3) % 4]),
    quest: findClue(lower, CLUES.quest) || (fallback ? fallback.quest : QUESTS[(seed >>> 6) % 4]),
  };
}

// Hands an idea to /generate, which starts writing it right away. Session
// storage instead of a link, so only a real click ever starts a story.
const IDEA_KEY = "storyIdea";

export const passIdea = (text) => sessionStorage.setItem(IDEA_KEY, text);

export function takeIdea() {
  const text = sessionStorage.getItem(IDEA_KEY);
  sessionStorage.removeItem(IDEA_KEY);
  return text;
}
