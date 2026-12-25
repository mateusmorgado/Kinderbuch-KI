"use client";
import Cut, { oval } from "./Cut";

// The four characters of Kinderbuch. They share one construction: a 240 x 260
// stage with the feet on y = 250, a pear-shaped body, an oversized head, the
// same ink-drop eyes and cheeks, and one accessory that tells their job.
//
//   funke  the dragon has the ideas and writes the stories
//   fips   the fox paints the pictures
//   luna   the moon cat reads aloud
//   sami   the snail carries the library

const INK = "#2a1f45";

const C = {
  tomato: "#f4573d",
  tomatoShade: "#cf3524",
  tomatoLight: "#ff8c6f",
  marigold: "#ffb52e",
  marigoldShade: "#ef8e1d",
  butter: "#ffe08a",
  butterShade: "#f7c14f",
  orange: "#ff9330",
  orangeShade: "#e26f17",
  cream: "#fff3dd",
  creamShade: "#f3d5b1",
  plum: "#5b2a55",
  plumShade: "#41193f",
  lilac: "#b99cf4",
  lilacShade: "#9372dc",
  lilacLight: "#d9c8ff",
  pink: "#ffb3bd",
  pinkShade: "#f2869a",
  teal: "#1fa096",
  tealShade: "#137a78",
  mint: "#8fe0cc",
};

const mirror = "translate(240 0) scale(-1 1)";

// Ink-drop eyes. `mood` swaps them for closed or surprised ones.
function Eyes({ left, right, y, mood, size = 9 }) {
  if (mood === "asleep" || mood === "happy") {
    // Asleep curves down like a lash, happy curves up like a smile.
    const bend = mood === "asleep" ? 9 : -11;
    return (
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round">
        {[left, right].map((x) => (
          <path key={x} d={`M${x - 10} ${y}q10 ${bend} 20 0`} />
        ))}
      </g>
    );
  }
  const ry = mood === "wow" ? size * 1.5 : size * 1.25;
  return (
    <g className="cast-blink">
      {[left, right].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={size} ry={ry} fill={INK} />
          <circle cx={x - size * 0.3} cy={y - ry * 0.42} r={size * 0.36} fill="#fff" />
        </g>
      ))}
    </g>
  );
}

const Cheeks = ({ left, right, y, fill }) => (
  <g fill={fill}>
    <ellipse cx={left} cy={y} rx="11" ry="7.5" />
    <ellipse cx={right} cy={y} rx="11" ry="7.5" />
  </g>
);

// The mouth opens while a character talks (see .cast-talk in globals.css).
function Mouth({ x, y, mood, width = 20 }) {
  if (mood === "wow") return <ellipse cx={x} cy={y + 5} rx="7" ry="9" fill={INK} />;
  if (mood === "talk") {
    return (
      <g className="cast-talk">
        <path d={`M${x - width / 2} ${y}q${width / 2} -3 ${width} 0q-1 ${width * 0.8} ${-width / 2} ${width * 0.8}q${-width / 2 + 1} 0 ${-width / 2} ${-width * 0.8}Z`} fill={INK} />
        <ellipse cx={x} cy={y + width * 0.62} rx={width * 0.24} ry="3.4" fill="#f4573d" />
      </g>
    );
  }
  return (
    <path
      d={`M${x - width / 2} ${y}q${width / 2} ${width * 0.55} ${width} 0`}
      fill="none"
      stroke={INK}
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  );
}

function Funke({ mood, prop, shy }) {
  const wing =
    "M86 158C62 104 34 84 6 88C17 98 18 110 12 122C26 118 36 126 36 140C48 134 60 142 62 160C70 156 80 164 86 176Z";
  return (
    <>
      <g className="cast-tail">
        <Cut
          d="M140 246C204 256 240 218 224 166C221 156 206 158 208 170C213 202 188 212 146 204Z"
          fill={C.tomato}
          shade={C.tomatoShade}
        />
        <g className="cast-flame">
          <Cut
            d="M216 176C196 170 190 150 202 132C204 142 210 142 212 134C216 122 212 112 220 100C222 116 240 126 240 148C240 166 230 176 216 176Z"
            fill={C.marigold}
            shade={C.marigoldShade}
            dx={-5}
            dy={-3}
          />
          <path d="M217 172C206 168 204 156 212 146C216 154 218 148 220 142C230 152 230 168 217 172Z" fill={C.butter} />
        </g>
      </g>
      <g className="cast-wing">
        <Cut d={wing} fill={C.lilac} shade={C.lilacShade} dx={-3} dy={-8} />
      </g>
      <g transform={mirror}>
        <g className="cast-wing">
          <Cut d={wing} fill={C.lilac} shade={C.lilacShade} dx={3} dy={-8} />
        </g>
      </g>

      <path d={oval(92, 246, 23, 11)} fill={C.tomatoShade} />
      <path d={oval(148, 246, 23, 11)} fill={C.tomatoShade} />
      <Cut
        d="M120 112C164 112 184 164 180 210C178 240 158 249 120 249C82 249 62 240 60 210C56 164 76 112 120 112Z"
        fill={C.tomato}
        shade={C.tomatoShade}
      >
        <path d={oval(114, 212, 40, 50)} fill={C.butter} />
        <g fill="none" stroke={C.butterShade} strokeWidth="5" strokeLinecap="round">
          <path d="M86 190q28 12 56 0M82 210q32 13 64 0M86 230q28 11 56 0" />
        </g>
      </Cut>

      {!shy && (
        <>
          <Cut d="M70 160C52 172 48 192 58 202C68 210 80 202 84 188Z" fill={C.tomato} shade={C.tomatoShade} dx={-4} dy={-4} />
          <Cut d="M170 160C188 172 192 192 182 202C172 210 160 202 156 188Z" fill={C.tomato} shade={C.tomatoShade} dx={-4} dy={-4} />
        </>
      )}

      <g className="cast-head">
        <Cut d="M92 40C78 28 72 12 78 -4C96 2 110 16 112 34Z" fill={C.marigold} shade={C.marigoldShade} dx={-5} dy={-2} />
        <Cut d="M148 40C162 28 168 12 162 -4C144 2 130 16 128 34Z" fill={C.marigold} shade={C.marigoldShade} dx={-5} dy={-2} />
        <Cut d="M66 74C46 62 34 66 26 78C38 80 38 90 44 96C52 96 60 98 66 104Z" fill={C.lilac} shade={C.lilacShade} dx={-2} dy={-6} />
        <Cut d="M174 74C194 62 206 66 214 78C202 80 202 90 196 96C188 96 180 98 174 104Z" fill={C.lilac} shade={C.lilacShade} dx={-2} dy={-6} />
        <Cut
          d="M120 22C162 22 180 48 178 78C196 92 192 128 160 136C140 141 100 141 80 136C48 128 44 92 62 78C60 48 78 22 120 22Z"
          fill={C.tomato}
          shade={C.tomatoShade}
        >
          <path d={oval(118, 116, 62, 27)} fill={C.tomatoLight} />
          <g fill={C.tomatoShade} opacity="0.55">
            <path d="M112 32q8 -8 16 0q-8 8 -16 0ZM98 44q7 -7 14 0q-7 7 -14 0ZM128 44q7 -7 14 0q-7 7 -14 0Z" />
          </g>
        </Cut>
        <g className="cast-face">
          <Cheeks left={68} right={172} y={96} fill="#ffb09c" />
          <Eyes left={92} right={148} y={76} mood={mood} size={10} />
          <g className="cast-nose">
            <ellipse cx="104" cy="102" rx="4" ry="5" fill={C.tomatoShade} />
            <ellipse cx="136" cy="102" rx="4" ry="5" fill={C.tomatoShade} />
            {mood !== "wow" && mood !== "talk" && <path d="M133 120l9 -3l-1 11Z" fill="#fff" />}
            <Mouth x={120} y={117} mood={mood} width={34} />
          </g>
        </g>
      </g>

      {/* Hands over the eyes while someone types a password. */}
      <g className={`cast-hands ${shy ? "is-up" : ""}`} aria-hidden="true">
        <Cut d="M62 176C44 150 52 96 72 72C80 58 104 56 114 68C120 80 114 96 98 98C90 118 92 148 88 172Z" fill={C.tomato} shade={C.tomatoShade} dx={-5} dy={-5} />
        <Cut d="M178 176C196 150 188 96 168 72C160 58 136 56 126 68C120 80 126 96 142 98C150 118 148 148 152 172Z" fill={C.tomato} shade={C.tomatoShade} dx={-5} dy={-5} />
        <g fill="none" stroke={C.tomatoShade} strokeWidth="4" strokeLinecap="round">
          <path d="M88 66v14M101 66v13M152 66v14M139 66v13" />
        </g>
      </g>

      {prop && !shy && (
        <g className="cast-write">
          <Cut d="M180 196C190 150 214 118 238 104C240 140 224 176 188 198Z" fill="#fff" shade={C.lilacLight} dx={-5} dy={-3} />
          <path d="M172 214C184 180 206 142 234 110" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path d={oval(178, 194, 14, 12)} fill={C.tomato} />
        </g>
      )}
    </>
  );
}

function Fips({ mood, prop }) {
  return (
    <>
      <g className="cast-tail">
        <Cut
          d="M150 244C214 254 246 206 232 158C226 136 206 118 196 122C204 146 186 160 172 176C158 194 150 220 150 244Z"
          fill={C.orange}
          shade={C.orangeShade}
        >
          <path d="M240 172C224 162 218 170 212 160C204 162 196 152 186 156L190 104L250 110Z" fill={C.cream} />
        </Cut>
      </g>
      <path d={oval(92, 246, 22, 11)} fill={C.plumShade} />
      <path d={oval(148, 246, 22, 11)} fill={C.plumShade} />
      <Cut
        d="M120 120C158 120 176 168 172 212C170 240 154 249 120 249C86 249 70 240 68 212C64 168 82 120 120 120Z"
        fill={C.orange}
        shade={C.orangeShade}
      >
        <path d="M116 128C150 138 150 190 138 208C132 200 128 208 116 224C106 208 102 200 94 208C82 190 84 138 116 128Z" fill={C.cream} />
      </Cut>
      <Cut d="M76 166C58 178 52 200 62 212C74 220 88 208 90 192Z" fill={C.plum} shade={C.plumShade} dx={-4} dy={-4} />
      {!prop && (
        <Cut d="M164 166C182 178 188 200 178 212C166 220 152 208 150 192Z" fill={C.plum} shade={C.plumShade} dx={-4} dy={-4} />
      )}

      <g className="cast-head">
        <Cut d="M54 84C40 48 42 14 56 2C78 10 100 32 108 52Z" fill={C.orange} shade={C.orangeShade} dx={-5} dy={-3}>
          <path d="M62 72C54 50 54 32 60 20C74 30 86 44 92 56Z" fill={C.plum} />
        </Cut>
        <Cut d="M186 84C200 48 198 14 184 2C162 10 140 32 132 52Z" fill={C.orange} shade={C.orangeShade} dx={-5} dy={-3}>
          <path d="M178 72C186 50 186 32 180 20C166 30 154 44 148 56Z" fill={C.plum} />
        </Cut>
        <Cut
          d="M120 34C164 34 200 54 206 88C208 100 196 106 186 112C164 126 142 146 120 146C98 146 76 126 54 112C44 106 32 100 34 88C40 54 76 34 120 34Z"
          fill={C.orange}
          shade={C.orangeShade}
        >
          <path d="M20 90C54 84 92 92 104 112C110 122 114 124 120 124C126 124 130 122 136 112C148 92 186 84 220 90L200 160L40 160Z" fill={C.cream} />
          <path d="M200 88C188 116 150 142 122 148L210 150Z" fill={C.creamShade} opacity="0.6" />
        </Cut>
        <g className="cast-face">
          <Cheeks left={70} right={170} y={108} fill="#ffb89a" />
          <Eyes left={90} right={150} y={84} mood={mood} size={9.5} />
          <g className="cast-nose">
            <path d="M107 112C107 105 133 105 133 112C133 120 125 126 120 126C115 126 107 120 107 112Z" fill={INK} />
            <ellipse cx="115" cy="111" rx="4" ry="2" fill="#fff" opacity="0.7" />
            <Mouth x={120} y={130} mood={mood} width={16} />
          </g>
        </g>
        {/* The painter's beret */}
        <g transform="rotate(-12 100 36)">
          <Cut d="M50 44C44 20 74 2 106 4C142 6 164 24 156 42C140 52 72 54 50 44Z" fill={C.teal} shade={C.tealShade} dx={-6} dy={-7} />
          <path d="M108 6q-1 -10 6 -14" fill="none" stroke={C.tealShade} strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>

      {prop && (
        <g className="cast-write">
          <path d="M182 212L228 120" stroke={C.butterShade} strokeWidth="8" strokeLinecap="round" />
          <path d="M221 134l8 -16" stroke={C.creamShade} strokeWidth="11" />
          <Cut d="M220 124C216 108 226 96 240 86C244 104 242 120 232 130Z" fill={C.tomato} shade={C.tomatoShade} dx={-3} dy={-3} />
          <Cut d="M160 164C184 172 200 184 200 198C198 212 184 214 174 206C162 200 152 194 150 188Z" fill={C.plum} shade={C.plumShade} dx={-4} dy={-4} />
        </g>
      )}
    </>
  );
}

function Luna({ mood, prop }) {
  return (
    <>
      <g className="cast-tail">
        <path d="M160 234C214 240 226 204 208 178C194 156 208 134 226 142" fill="none" stroke={C.lilacShade} strokeWidth="24" strokeLinecap="round" />
        <path d="M157 230C208 236 220 202 204 176C190 152 204 131 223 138" fill="none" stroke={C.lilac} strokeWidth="17" strokeLinecap="round" />
      </g>
      <path d={oval(94, 246, 22, 11)} fill={C.lilacShade} />
      <path d={oval(146, 246, 22, 11)} fill={C.lilacShade} />
      <Cut
        d="M120 118C160 118 178 168 174 212C172 240 154 249 120 249C86 249 68 240 66 212C62 168 80 118 120 118Z"
        fill={C.lilac}
        shade={C.lilacShade}
      >
        <path d={oval(114, 204, 32, 46)} fill={C.lilacLight} />
      </Cut>
      {!prop && (
        <>
          <Cut d="M74 166C58 180 56 202 66 212C78 218 88 206 90 190Z" fill={C.lilac} shade={C.lilacShade} dx={-4} dy={-4} />
          <Cut d="M166 166C182 180 184 202 174 212C162 218 152 206 150 190Z" fill={C.lilac} shade={C.lilacShade} dx={-4} dy={-4} />
        </>
      )}

      <g className="cast-head">
        <Cut d="M56 78C46 46 48 18 58 8C80 14 100 30 108 46Z" fill={C.lilac} shade={C.lilacShade} dx={-5} dy={-3}>
          <path d="M64 66C58 48 58 34 62 26C76 32 86 42 92 50Z" fill={C.pink} />
        </Cut>
        <Cut d="M184 78C194 46 192 18 182 8C160 14 140 30 132 46Z" fill={C.lilac} shade={C.lilacShade} dx={-5} dy={-3}>
          <path d="M176 66C182 48 182 34 178 26C164 32 154 42 148 50Z" fill={C.pink} />
        </Cut>
        <Cut
          d="M120 34C168 34 198 58 196 94C194 128 162 146 120 146C78 146 46 128 44 94C42 58 72 34 120 34Z"
          fill={C.lilac}
          shade={C.lilacShade}
        >
          <path d={oval(118, 128, 40, 25)} fill={C.lilacLight} />
          <g fill={C.lilacShade}>
            <path d="M40 92q20 0 26 5q-8 5 -26 3ZM42 110q18 -2 24 2q-6 6 -22 6ZM200 92q-20 0 -26 5q8 5 26 3ZM198 110q-18 -2 -24 2q6 6 22 6Z" />
          </g>
        </Cut>
        {/* The crescent on her forehead */}
        <path d="M127 40A15 15 0 1 0 131 63A12.5 12.5 0 0 1 127 40Z" fill={C.butter} transform="rotate(-8 120 52)" />
        <g className="cast-face">
          <Cheeks left={66} right={174} y={114} fill="#f7a8c9" />
          <Eyes left={91} right={149} y={92} mood={mood} size={9} />
          {/* Reading glasses */}
          <g fill="#fff" fillOpacity="0.16" stroke={C.marigold} strokeWidth="5">
            <circle cx="91" cy="92" r="23" />
            <circle cx="149" cy="92" r="23" />
            <path d="M113 87q7 -6 14 0" fill="none" strokeLinecap="round" />
          </g>
          <g className="cast-nose">
            <path d="M112 113q8 -5 16 0q-2 8 -8 9q-6 -1 -8 -9Z" fill="#e2668f" />
            <Mouth x={120} y={125} mood={mood} width={18} />
          </g>
        </g>
      </g>

      {prop && (
        <g className="cast-read">
          <Cut d="M50 176C76 166 104 170 120 182C136 170 164 166 190 176L196 234C168 224 138 228 120 240C102 228 72 224 44 234Z" fill={C.tomato} shade={C.tomatoShade} dx={-6} dy={-5} />
          <path d="M58 170C82 162 106 166 120 178L120 230C104 220 78 216 53 224Z" fill="#fffdf6" />
          <path d="M182 170C158 162 134 166 120 178L120 230C136 220 162 216 187 224Z" fill="#f3e6d2" />
          <g fill="none" stroke="#d8c5ae" strokeWidth="3.5" strokeLinecap="round">
            <path d="M68 183q22 -5 40 5M66 196q22 -5 42 5M65 209q22 -4 30 1M172 183q-22 -5 -40 5M174 196q-22 -5 -42 5" />
          </g>
          <Cut d={oval(50, 206, 15, 13)} fill={C.lilac} shade={C.lilacShade} dx={-4} dy={-4} />
          <Cut d={oval(190, 206, 15, 13)} fill={C.lilac} shade={C.lilacShade} dx={-4} dy={-4} />
        </g>
      )}
    </>
  );
}

function Sami({ mood, prop }) {
  return (
    <>
      {prop && (
        <g className="cast-books">
          <g transform="rotate(5 164 92)">
            <Cut d="M118 84h92a5 5 0 0 1 5 5v16a5 5 0 0 1 -5 5h-92Z" fill={C.tomato} shade={C.tomatoShade} dx={0} dy={-6} />
            <path d="M124 90h90v13h-90Z" fill="#fffaf0" />
          </g>
          <g transform="rotate(-4 164 70)">
            <Cut d="M130 60h76v26h-76a5 5 0 0 1 -5 -5v-16a5 5 0 0 1 5 -5Z" fill={C.marigold} shade={C.marigoldShade} dx={0} dy={-6} />
            <path d="M127 66h73v13h-73Z" fill="#fffaf0" />
          </g>
          <g transform="rotate(7 164 46)">
            <Cut d="M134 38h66a5 5 0 0 1 5 5v13a5 5 0 0 1 -5 5h-66Z" fill={C.lilac} shade={C.lilacShade} dx={0} dy={-6} />
            <path d="M140 44h64v10h-64Z" fill="#fffaf0" />
          </g>
        </g>
      )}
      <g className="cast-shell">
        <Cut d={oval(160, 172, 66)} fill={C.teal} shade={C.tealShade} dx={-9} dy={-8} />
        <path
          d="M162 228C128 230 106 204 110 172C114 142 142 124 170 130C196 136 210 160 204 184C198 204 178 212 162 204C146 196 142 178 152 168C162 160 176 166 174 178"
          fill="none"
          stroke={C.butter}
          strokeWidth="13"
          strokeLinecap="round"
        />
      </g>
      <Cut
        d="M22 250C8 250 6 236 20 230C38 222 34 200 32 176C30 144 48 124 74 124C102 124 112 146 108 172C106 204 128 218 158 222C196 226 228 232 236 244C238 249 234 250 228 250Z"
        fill={C.pink}
        shade={C.pinkShade}
        dx={-7}
        dy={-7}
      >
        <g fill="none" stroke={C.pinkShade} strokeWidth="4" strokeLinecap="round" opacity="0.7">
          <path d="M48 236q8 -5 16 0M82 238q8 -5 16 0M118 240q8 -4 16 0" />
        </g>
      </Cut>
      <g className="cast-head">
        <path d="M56 134C52 116 48 104 44 92M88 134C90 116 94 104 100 92" fill="none" stroke={C.pinkShade} strokeWidth="13" strokeLinecap="round" />
        <path d="M54 134C50 116 46 104 42 91M86 134C88 116 92 104 98 91" fill="none" stroke={C.pink} strokeWidth="9" strokeLinecap="round" />
        <Cut d={oval(42, 80, 22)} fill={C.pink} shade={C.pinkShade} dx={-5} dy={-5} />
        <Cut d={oval(100, 80, 22)} fill={C.pink} shade={C.pinkShade} dx={-5} dy={-5} />
        <g className="cast-face">
          <Eyes left={42} right={100} y={80} mood={mood} size={9} />
          <g className="cast-nose">
            <Cheeks left={46} right={94} y={168} fill="#ff8ba0" />
            <Mouth x={70} y={160} mood={mood} width={22} />
          </g>
        </g>
      </g>
    </>
  );
}

const CAST = { funke: Funke, fips: Fips, luna: Luna, sami: Sami };

export const CAST_NAMES = Object.keys(CAST);

// Where each head sits on the 240 x 260 stage, for round portraits.
const HEAD_BOX = {
  funke: "22 -14 196 170",
  fips: "22 -14 196 170",
  luna: "22 -6 196 164",
  sami: "-22 44 170 146",
};

// The bare character, to be placed inside another drawing.
export function CharacterArt({ name, mood = "smile", prop = false, shy = false }) {
  const Art = CAST[name] || Funke;
  return (
    <g className={`cast cast-${name}`}>
      <Art mood={mood} prop={prop} shy={shy} />
    </g>
  );
}

// A character on its own. Decorative unless it gets a `title`.
export default function Character({
  name,
  mood,
  prop,
  shy,
  portrait = false,
  title,
  className = "",
}) {
  return (
    <svg
      viewBox={portrait ? HEAD_BOX[name] : "-4 -14 252 270"}
      className={`cast-svg ${portrait ? "cast-portrait" : ""} ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <CharacterArt name={name} mood={mood} prop={prop} shy={shy} />
    </svg>
  );
}
