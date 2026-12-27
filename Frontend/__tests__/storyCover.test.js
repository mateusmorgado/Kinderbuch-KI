import { storyCover } from "../app/utils/storyCover";

describe("storyCover", () => {
  it.each([
    ["Der kleine Drache", "/misc/dragon.webp"],
    ["The moon cat", "/misc/cat.png"],
    ["A puppy in the snow", "/misc/dog.png"],
    ["Die Hexe im Wald", "/misc/girl-mag.png"],
  ])("picks a matching character for %s", (title, character) => {
    expect(storyCover({ _id: "1", title }).character).toBe(character);
  });

  it("does not mistake other words for a cat", () => {
    expect(storyCover({ _id: "1", title: "The catalogue" }).character).not.toBe("/misc/cat.png");
  });

  it("gives the same story the same cover every time", () => {
    const story = { _id: "68f0c2", title: "Ein Fuchs", prompt: "Ein Fuchs am Meer" };
    expect(storyCover(story)).toEqual(storyCover({ ...story }));
  });

  it("still returns a cover when a story has no title or prompt", () => {
    expect(storyCover({ _id: "9" })).toEqual({
      character: expect.any(String),
      background: expect.any(String),
    });
  });
});
