const CHARACTERS = [
  { words: /drache|dragon/i, src: "/misc/dragon.webp" },
  { words: /katze|kater|kätzchen|\bcats?\b|kitten/i, src: "/misc/cat.png" },
  { words: /hund|welpe|\bdogs?\b|puppy/i, src: "/misc/dog.png" },
  { words: /hexe|zauber|witch|wizard/i, src: "/misc/girl-mag.png" },
];

const CHILDREN = ["/misc/girl-mag.png", "/misc/boy-mag.png"];
const BACKGROUNDS = ["var(--curiosity)", "var(--calm)", "var(--adventure)"];

// Cover for a story without its own picture: one of the app's characters on one
// of its gradients. The same story always gets the same cover.
export function storyCover({ _id = "", title = "", prompt = "" }) {
  const number = [...String(_id)].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const match = CHARACTERS.find(({ words }) => words.test(`${title} ${prompt}`));

  return {
    character: match?.src ?? CHILDREN[number % CHILDREN.length],
    background: BACKGROUNDS[number % BACKGROUNDS.length],
  };
}
