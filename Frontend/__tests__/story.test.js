import {
  HEROES,
  PLACES,
  QUESTS,
  nextIdea,
  passIdea,
  sceneFromText,
  sentence,
  sentenceParts,
  shuffleIdea,
  takeIdea,
} from "../app/world/story";

const idea = { hero: "funke", place: "forest", quest: "star" };

describe("sentence", () => {
  it("builds a German sentence with the verb before the place", () => {
    expect(sentence(idea, "de")).toBe("Ein kleiner Drache findet im Zauberwald einen verlorenen Stern.");
  });

  it("builds an English sentence", () => {
    expect(sentence(idea, "en")).toBe("A little dragon finds a lost star in the magic forest.");
  });

  it("has words for every choice in both languages", () => {
    for (const language of ["de", "en"]) {
      for (const hero of HEROES) {
        for (const place of PLACES) {
          for (const quest of QUESTS) {
            const parts = sentenceParts({ hero, place, quest }, language);
            expect(parts.every((part) => part.text)).toBe(true);
          }
        }
      }
    }
  });
});

describe("changing the idea", () => {
  it("goes through all options of one slot and starts over", () => {
    let current = idea;
    for (let i = 0; i < PLACES.length; i += 1) current = nextIdea(current, "place");
    expect(current).toEqual(idea);
    expect(nextIdea(idea, "hero")).toEqual({ ...idea, hero: "fips" });
  });

  it("changes all three parts when shuffled", () => {
    for (const random of [() => 0, () => 0.5, () => 0.999]) {
      const next = shuffleIdea(idea, random);
      expect(next.hero).not.toBe(idea.hero);
      expect(next.place).not.toBe(idea.place);
      expect(next.quest).not.toBe(idea.quest);
    }
  });
});

describe("sceneFromText", () => {
  // The picture must match the sentence the visitor put together.
  it("finds its way back from every sentence of the story kit", () => {
    for (const language of ["de", "en"]) {
      for (const hero of HEROES) {
        for (const place of PLACES) {
          for (const quest of QUESTS) {
            const picture = { hero, place, quest };
            expect(sceneFromText(sentence(picture, language))).toEqual(picture);
          }
        }
      }
    }
  });

  it("takes the hero that is named first", () => {
    expect(sceneFromText("A fox meets a dragon").hero).toBe("fips");
  });

  it("always gives an idea without clues the same picture", () => {
    const picture = sceneFromText("Oma backt einen Kuchen");
    expect(HEROES).toContain(picture.hero);
    expect(PLACES).toContain(picture.place);
    expect(QUESTS).toContain(picture.quest);
    expect(sceneFromText("Oma backt einen Kuchen")).toEqual(picture);
  });

  it("uses the fallback for missing clues, and copes with no text", () => {
    const fallback = { hero: "funke", place: "forest", quest: null };
    expect(sceneFromText("Eine Katze", fallback)).toEqual({ ...fallback, hero: "luna" });
    expect(sceneFromText(undefined, fallback)).toEqual(fallback);
  });
});

it("hands an idea over exactly once", () => {
  passIdea("Ein Drache");
  expect(takeIdea()).toBe("Ein Drache");
  expect(takeIdea()).toBeNull();
});
