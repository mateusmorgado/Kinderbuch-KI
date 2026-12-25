"use client";
import Cut, { oval } from "./Cut";
import { CharacterArt } from "./cast";

// The four places a story can happen in, drawn on a 1600 x 900 stage. Every
// place follows the same plan: a flat sky, one huge disc behind the hero, two
// or three paper layers and the ground. The hero always stands in the middle,
// so a scene can be cropped to any shape: full screen, phone or book cover.

// Day and night colour of one shape. The browser picks by `color-scheme`.
const dn = (day, night) => `light-dark(${day}, ${night})`;

const range = (n) => Array.from({ length: n }, (_, i) => i);

function Disc({ fill, shade, r = 262, cy = 590, children }) {
  return (
    <g className="scene-disc">
      <Cut d={oval(800, cy, r)} fill={fill} shade={shade} dx={-16} dy={-12}>
        {children}
      </Cut>
    </g>
  );
}

// One paper layer that pops up from below, `order` after the others.
function Layer({ order = 0, children, className = "" }) {
  return (
    <g className={`scene-layer ${className}`} style={{ "--order": order }}>
      {children}
    </g>
  );
}

const Star = ({ x, y, r = 6, delay = 0, fill = "#fff" }) => (
  <path
    className="scene-star"
    style={{ animationDelay: `${delay}s` }}
    d={`M${x} ${y - r * 2}Q${x + r * 0.35} ${y - r * 0.35} ${x + r * 2} ${y}Q${x + r * 0.35} ${y + r * 0.35} ${x} ${y + r * 2}Q${x - r * 0.35} ${y + r * 0.35} ${x - r * 2} ${y}Q${x - r * 0.35} ${y - r * 0.35} ${x} ${y - r * 2}Z`}
    fill={fill}
  />
);

/* ---------- Forest ---------- */

function LeafTree({ x, y, s = 1, w = 1, fill, shade, vein }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * w} ${s})`}>
      <path d="M-9 40L-6 -120h12L9 40Z" fill={dn("#6b3b5e", "#2b1a47")} />
      <Cut d="M0 -30C-92 -62 -94 -214 0 -318C94 -214 92 -62 0 -30Z" fill={fill} shade={shade} dx={-14} dy={-8} />
      <path
        d="M0 -20V-268M0 -92L-42 -132M0 -92L42 -132M0 -150L-40 -190M0 -150L40 -190M0 -206L-26 -234M0 -206L26 -234"
        fill="none"
        stroke={vein}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </g>
  );
}

function RoundTree({ x, y, s = 1, fill, shade }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 40L-7 -130h14L10 40Z" fill={dn("#6b3b5e", "#2b1a47")} />
      <path d="M0 -70L34 -112M0 -92L-30 -126" stroke={dn("#6b3b5e", "#2b1a47")} strokeWidth="8" strokeLinecap="round" />
      <Cut d="M0 -96C-60 -84 -104 -122 -94 -172C-104 -226 -58 -272 -4 -262C56 -274 104 -230 94 -176C106 -124 60 -84 0 -96Z" fill={fill} shade={shade} dx={-15} dy={-12} />
      <g fill={shade} opacity="0.7">
        <path d={oval(-34, -200, 9, 6) + oval(10, -222, 9, 6) + oval(-6, -160, 9, 6) + oval(40, -176, 9, 6) + oval(-56, -150, 8, 5)} />
      </g>
    </g>
  );
}

function Mushroom({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Cut d="M-13 0C-10 -20 -12 -34 -14 -44h28C12 -34 10 -20 13 0Z" fill="#fff3dd" shade="#e9c9a6" dx={-5} dy={0} />
      <Cut d="M-46 -38C-44 -84 -20 -98 0 -98C20 -98 44 -84 46 -38C20 -30 -20 -30 -46 -38Z" fill="#f4573d" shade="#cf3524" />
      <path d={oval(-18, -68, 9, 7) + oval(10, -80, 7, 5) + oval(18, -54, 8, 6) + oval(-4, -48, 5, 4)} fill="#fff3dd" />
    </g>
  );
}

function Fern({ x, y, s = 1, flip = 1, fill, shade }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      {[-58, -30, -4, 22].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <Cut d={`M0 0C-26 -60 -22 -${130 + i * 8} 0 -${176 + (i % 2) * 34}C24 -${130 + i * 8} 26 -60 0 0Z`} fill={fill} shade={shade} dx={-8} dy={0} />
        </g>
      ))}
    </g>
  );
}

function Forest() {
  const far = [dn("#7fd0b6", "#2d3f86"), dn("#63bda3", "#253575")];
  const mid = [dn("#37a88c", "#23608a"), dn("#258a76", "#1a4a75"), dn("#1f7768", "#153c64")];
  const near = [dn("#1a7d72", "#1a4470"), dn("#0f625d", "#122f58"), dn("#0b4f4e", "#0e2549")];
  return (
    <>
      <Disc fill={dn("#ffe08a", "#ffefc2")} shade={dn("#ffcf5c", "#ecd194")} />
      <Layer order={1}>
        <Cut d="M-20 640C160 520 330 560 470 610C600 560 700 600 800 640C940 570 1060 560 1180 610C1320 530 1480 540 1620 620V920H-20Z" fill={far[0]} shade={far[1]} dx={0} dy={-12} />
        <LeafTree x={612} y={650} s={0.42} fill={far[1]} shade={dn("#4fa98f", "#1f2d68")} vein={far[0]} />
        <LeafTree x={1012} y={640} s={0.5} fill={far[1]} shade={dn("#4fa98f", "#1f2d68")} vein={far[0]} />
      </Layer>
      <Layer order={2}>
        <RoundTree x={520} y={740} s={1.02} fill={mid[0]} shade={mid[1]} />
        <LeafTree x={360} y={740} s={1.1} fill={mid[1]} shade={mid[2]} vein={mid[0]} />
        <LeafTree x={1096} y={740} s={0.98} fill={mid[0]} shade={mid[1]} vein={mid[2]} />
        <RoundTree x={1262} y={750} s={1.24} fill={mid[1]} shade={mid[2]} />
        <Cut d="M-20 730C200 660 420 700 620 716C760 690 900 690 1020 716C1200 690 1420 670 1620 730V920H-20Z" fill={mid[0]} shade={mid[1]} dx={0} dy={-12} />
      </Layer>
      <Layer order={3}>
        <LeafTree x={150} y={800} s={1.7} fill={near[0]} shade={near[1]} vein={near[2]} />
        <LeafTree x={1470} y={800} s={1.8} fill={near[0]} shade={near[1]} vein={near[2]} />
        <Cut d="M-20 792C260 740 520 762 800 764C1080 762 1340 740 1620 792V920H-20Z" fill={dn("#ffc857", "#3b56a0")} shade={dn("#f2a93a", "#2c4488")} dx={0} dy={-10} />
        <Mushroom x={468} y={820} s={0.92} />
        <Mushroom x={532} y={828} s={0.58} />
        <Mushroom x={1130} y={824} s={0.7} />
      </Layer>
      <Layer order={4}>
        <Fern x={20} y={930} s={1.25} fill={near[1]} shade={near[2]} />
        <Fern x={300} y={940} s={0.72} fill={near[0]} shade={near[1]} />
        <Fern x={1580} y={930} s={1.3} flip={-1} fill={near[1]} shade={near[2]} />
        <Fern x={1290} y={942} s={0.76} flip={-1} fill={near[0]} shade={near[1]} />
      </Layer>
    </>
  );
}

/* ---------- Moon ---------- */

function Crater({ x, y, rx, fill, rim }) {
  return (
    <g>
      <path d={oval(x, y, rx, rx * 0.34)} fill={rim} />
      <path d={oval(x + rx * 0.07, y + rx * 0.07, rx * 0.84, rx * 0.25)} fill={fill} />
    </g>
  );
}

const STARS = [
  [70, 90, 4], [180, 210, 6], [96, 560, 5], [330, 60, 3], [392, 250, 4], [420, 520, 7], [130, 330, 3],
  [470, 130, 5], [510, 390, 3], [610, 44, 4], [690, 210, 3], [800, 90, 5], [905, 240, 4], [980, 40, 3],
  [1070, 170, 6], [1100, 420, 4], [1180, 300, 3], [1210, 90, 4], [1250, 560, 5], [1330, 190, 3],
  [1420, 60, 6], [1490, 250, 4], [1540, 430, 7], [1560, 130, 3], [1480, 600, 4], [340, 420, 3],
];

function Moon() {
  const ground = [dn("#ffe6a6", "#c9b8f5"), dn("#f6c869", "#9f8adf"), dn("#eab04c", "#8672c9")];
  return (
    <>
      <g>
        {STARS.map(([x, y, r], i) => (
          <Star key={i} x={x} y={y} r={r} delay={(i % 7) * 0.5} fill={i % 5 ? "#fff" : "#ffe08a"} />
        ))}
      </g>
      <Disc fill={dn("#4cc5c0", "#2f86b8")} shade={dn("#2a9aa6", "#215f96")} r={250}>
        <g fill={dn("#a9e07f", "#5cb596")}>
          <path d="M600 470C660 400 740 372 800 380C830 410 780 430 790 462C740 480 750 520 700 530C660 560 620 540 590 560Z" />
          <path d="M880 400C940 420 990 470 1010 530C980 560 930 540 920 500C880 480 860 440 880 400Z" />
          <path d="M930 610C980 600 1030 610 1040 640L1000 720C960 700 920 660 930 610Z" />
          <path d="M560 640C600 620 650 650 660 700L600 740Z" />
        </g>
        <g fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="11" strokeLinecap="round">
          <path d="M600 600q60 -20 120 0M860 580q40 -14 90 2M820 430q30 -10 60 0" />
        </g>
      </Disc>
      <Layer order={1}>
        {/* Ringed planet */}
        <g transform="translate(232 392) rotate(-18)">
          <Cut d={oval(0, 0, 62)} fill="#ff8c6f" shade="#e2553b" dx={-12} dy={-6}>
            <path d="M-80 -22q80 24 160 0v16q-80 24 -160 0ZM-80 16q80 24 160 0v9q-80 24 -160 0Z" fill="#f4573d" opacity="0.6" />
          </Cut>
          <path d="M-60 -10C-120 6 -128 26 -70 26C-10 26 76 6 106 -14C126 -28 98 -34 58 -26" fill="none" stroke="#ffe08a" strokeWidth="10" strokeLinecap="round" />
        </g>
        {/* Rocket */}
        <g className="scene-float">
          <g transform="translate(1352 440) rotate(24)">
            <path className="cast-flame" d="M-20 96C-16 140 -6 160 0 176C8 158 18 140 20 96Z" fill="#ffb52e" />
            <Cut d="M-34 40C-66 54 -72 84 -66 108C-52 92 -40 88 -28 88ZM34 40C66 54 72 84 66 108C52 92 40 88 28 88Z" fill="#f4573d" shade="#cf3524" dx={-5} dy={-3} />
            <Cut d="M0 -112C44 -72 50 24 32 100H-32C-50 24 -44 -72 0 -112Z" fill="#fff7ea" shade="#d9c8ff" dx={-13} dy={0}>
              <path d="M-60 -52H60V-120H-60Z" fill="#f4573d" />
            </Cut>
            <path d={oval(0, -8, 20)} fill="#ffb52e" />
            <path d={oval(0, -8, 13)} fill="#4cc5c0" />
          </g>
        </g>
      </Layer>
      <Layer order={2}>
        <Cut d="M-20 720C120 640 260 700 380 670C470 640 560 690 660 700C800 660 960 690 1040 676C1180 630 1300 700 1420 668C1510 650 1570 680 1620 700V920H-20Z" fill={ground[1]} shade={ground[2]} dx={0} dy={-12} />
        <Crater x={420} y={722} rx={46} fill={ground[2]} rim={ground[0]} />
        <Crater x={1210} y={716} rx={60} fill={ground[2]} rim={ground[0]} />
      </Layer>
      <Layer order={3}>
        <Cut d="M-20 800C240 736 540 762 800 762C1060 762 1360 736 1620 800V920H-20Z" fill={ground[0]} shade={ground[1]} dx={0} dy={-10} />
        <Crater x={250} y={842} rx={96} fill={ground[1]} rim={ground[2]} />
        <Crater x={560} y={806} rx={40} fill={ground[1]} rim={ground[2]} />
        <Crater x={1080} y={834} rx={64} fill={ground[1]} rim={ground[2]} />
        <Crater x={1380} y={812} rx={84} fill={ground[1]} rim={ground[2]} />
        {/* A little flag */}
        <path d="M428 818V690" stroke="#5b2a55" strokeWidth="8" strokeLinecap="round" />
        <Cut d="M432 692C462 676 480 706 516 690V738C480 754 462 724 432 740Z" fill="#f4573d" shade="#cf3524" dx={-5} dy={-5} />
      </Layer>
    </>
  );
}

/* ---------- Sea ---------- */

const waves = (y, width, height) => {
  let d = `M${-width * 2} ${y}`;
  for (let x = -width * 2; x < 1600 + width * 2; x += width) {
    d += `q${width * 0.5} ${-height} ${width} 0`;
  }
  return `${d}V940H${-width * 2}Z`;
};

function Wave({ y, width, height, fill, shade, reverse }) {
  return (
    <g className={`scene-wave ${reverse ? "is-reverse" : ""}`} style={{ "--wave": `${width}px` }}>
      <Cut d={waves(y, width, height)} fill={fill} shade={shade} dx={0} dy={11} />
    </g>
  );
}

function Sea({ children }) {
  const sea = [dn("#57c3c0", "#2f5aa8"), dn("#2ba3a8", "#24478f"), dn("#178493", "#1b3677"), dn("#0f6a7d", "#142a61")];
  const crest = [dn("#8fe0d5", "#4776c4"), dn("#57c3c0", "#3863b0"), dn("#38acaf", "#2a509a"), dn("#2590a0", "#203f85")];
  return (
    <>
      <Disc fill={dn("#ff7d5e", "#ffefc2")} shade={dn("#f4573d", "#ecd194")} r={250} cy={560} />
      <Layer order={1}>
        <g fill={dn("#fff1e2", "#4a3f8f")}>
          <path d="M150 470c4 -36 60 -44 78 -14c30 -14 62 4 58 32c22 2 26 32 0 34H132c-32 -2 -20 -50 18 -52Z" />
          <path d="M1190 420c4 -30 50 -36 64 -12c26 -10 50 4 48 28c18 2 22 26 0 28H1176c-26 -2 -18 -42 14 -44Z" />
        </g>
        <Wave y={664} width={120} height={36} fill={sea[0]} shade={crest[0]} />
      </Layer>
      <Layer order={2}>
        {/* Lighthouse */}
        <g transform="translate(1356 716)">
          <Cut d="M-150 60C-140 -10 -70 -34 0 -30C70 -34 130 0 150 60Z" fill={dn("#8a5a80", "#3d2c69")} shade={dn("#6b3b5e", "#2b1d50")} />
          <linearGradient id="beam" x1="1" x2="0" y1="0" y2="0">
            <stop offset="0" stopColor="#ffe08a" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
          </linearGradient>
          <path className="scene-beam" d="M-10 -292L-520 -430V-212Z" fill="url(#beam)" />
          <Cut d="M-44 -20L-30 -260H30L44 -20Z" fill="#fff7ea" shade="#e2cfc4" dx={-14} dy={0}>
            <path d="M-60 -70L60 -100V-50L-60 -20ZM-60 -160L60 -190V-140L-60 -110ZM-60 -250L60 -280V-230L-60 -200Z" fill="#f4573d" />
          </Cut>
          <path d="M-42 -262h84v12h-84Z" fill="#5b2a55" />
          <path d="M-22 -316h44v54h-44Z" fill="#ffe08a" />
          <Cut d="M-34 -314C-24 -346 24 -346 34 -314Z" fill="#f4573d" shade="#cf3524" dx={-5} dy={-3} />
        </g>
        {/* Whale */}
        <g className="scene-float">
          <g transform="translate(286 716)">
            <path d="M-46 -120q-4 -40 -34 -40M-46 -120q2 -42 32 -44M-46 -120v-46" fill="none" stroke={dn("#ffffff", "#8fb0ec")} strokeWidth="9" strokeLinecap="round" />
            <Cut d="M-150 40C-162 -60 -96 -104 -20 -100C50 -98 80 -30 128 -40C120 -66 128 -92 150 -106C156 -86 164 -78 186 -82C190 -40 170 40 100 70H-120Z" fill={dn("#5b7fe0", "#6a6fd6")} shade={dn("#4060bd", "#4f51b4")} dx={-8} dy={-10}>
              <path d="M-180 20C-110 40 -30 34 20 90H-180Z" fill={dn("#dfe9ff", "#a9b2f2")} />
            </Cut>
            <ellipse cx="-98" cy="-22" rx="7" ry="9" fill="#2a1f45" />
            <circle cx="-100" cy="-26" r="2.6" fill="#fff" />
            <path d="M-116 4q16 12 32 2" fill="none" stroke="#2a1f45" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        </g>
        <Wave y={728} width={150} height={44} fill={sea[1]} shade={crest[1]} reverse />
      </Layer>
      {children}
      <Layer order={3}>
        <Wave y={816} width={180} height={50} fill={sea[2]} shade={crest[2]} />
      </Layer>
      <Layer order={4}>
        <Wave y={880} width={220} height={52} fill={sea[3]} shade={crest[3]} reverse />
      </Layer>
    </>
  );
}

// The hero's folded paper boat; drawn in front of them.
const PaperBoat = () => (
  <g>
    <Cut d="M588 700L700 722H900L1012 700L948 836H652Z" fill="#fffaf0" shade="#e4d3c6" dx={-10} dy={-8} />
    <path d="M700 722L800 836H652L588 700ZM900 722L800 836H948L1012 700Z" fill="#f4e6d8" />
    <path d="M700 722L800 836L900 722Z" fill="#fffaf0" />
    <path d={oval(716, 772, 11) + oval(884, 772, 11)} fill="#f4573d" />
  </g>
);

/* ---------- Winter town ---------- */

const SNOW = [dn("#ffffff", "#c5cdf8"), dn("#d5e4fb", "#949fe0"), dn("#b9cff3", "#7681cc")];

function House({ x, y, w = 120, h = 180, tilt = 0, fill, shade, roof = 80, lit = [] }) {
  const cols = w > 110 ? 2 : 1;
  return (
    <g transform={`translate(${x} ${y}) skewX(${tilt})`}>
      <path d={`M${w * 0.18} ${-h - roof * 0.9}h${w * 0.16}v${roof}h${-w * 0.16}Z`} fill={shade} />
      <path d={`M${w * 0.14} ${-h - roof * 0.92}q${w * 0.12} -16 ${w * 0.24} 0v10h${-w * 0.24}Z`} fill={SNOW[0]} />
      <Cut d={`M${-w / 2} 40V${-h}L0 ${-h - roof}L${w / 2} ${-h}V40Z`} fill={fill} shade={shade} dx={-13} dy={0}>
        {/* Houses sink into the dark at night, only the windows stay bright. */}
        <path d={`M${-w} 60V${-h - roof}H${w}V60Z`} fill={dn("transparent", "rgba(27, 29, 88, 0.42)")} />
      </Cut>
      <Cut
        d={`M${-w / 2 - 14} ${-h + 10}L0 ${-h - roof - 14}L${w / 2 + 14} ${-h + 10}q-9 14 -20 2q-10 12 -${w * 0.16} -8L0 ${-h - roof + 34}L${-w * 0.3} ${-h - 2}q-10 16 -20 6q-10 14 -${w * 0.12} 6Z`}
        fill={SNOW[0]}
        shade={SNOW[1]}
        dx={-4}
        dy={-7}
      />
      {range(cols * 2).map((i) => {
        const cx = cols === 1 ? 0 : (i % 2 ? 1 : -1) * w * 0.22;
        const cy = -h + 34 + Math.floor(i / cols) * 58;
        return (
          <g key={i}>
            <path
              className={lit.includes(i) ? "scene-window" : ""}
              d={`M${cx - 14} ${cy + 34}V${cy + 10}a14 14 0 0 1 28 0V${cy + 34}Z`}
              fill={lit.includes(i) ? "#ffe08a" : dn("#5b2a55", "#2a1f5a")}
            />
            <path d={`M${cx} ${cy - 4}V${cy + 34}M${cx - 14} ${cy + 16}h28`} stroke={shade} strokeWidth="3.5" />
            <path d={`M${cx - 18} ${cy + 34}h36`} stroke={SNOW[0]} strokeWidth="7" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
}

function Fir({ x, y, s = 1 }) {
  const green = [dn("#1f9086", "#27569a"), dn("#146d6b", "#1c3f7c")];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 20V-40H9V20Z" fill={dn("#6b3b5e", "#2b1a47")} />
      {[0, 1, 2].map((i) => {
        const w = 78 - i * 17;
        const top = -150 - i * 58;
        const base = -28 - i * 58;
        return (
          <g key={i}>
            <Cut d={`M0 ${top}L${w} ${base}Q${w * 0.5} ${base + 16} 0 ${base + 8}Q${-w * 0.5} ${base + 16} ${-w} ${base}Z`} fill={green[0]} shade={green[1]} dx={-13} dy={0} />
            <path d={`M0 ${top - 4}L${w * 0.44} ${top + 60}q-8 12 -${w * 0.2} -2q-8 16 -${w * 0.24} 2q-9 14 -${w * 0.22} -2q-9 10 -${w * 0.22} 2Z`} fill={SNOW[0]} />
          </g>
        );
      })}
    </g>
  );
}

function Town() {
  return (
    <>
      <Disc fill={dn("#fff3c9", "#ffefc2")} shade={dn("#ffe08a", "#ecd194")} r={256} cy={580} />
      <Layer order={1}>
        <Cut d="M-20 640C140 540 300 560 460 620C600 580 760 610 860 630C1000 560 1180 550 1300 600C1420 560 1540 570 1620 620V920H-20Z" fill={SNOW[2]} shade={dn("#a3bdeb", "#6570bd")} dx={0} dy={-12} />
        <Fir x={640} y={680} s={0.5} />
        <Fir x={972} y={676} s={0.56} />
      </Layer>
      <Layer order={2}>
        <House x={330} y={740} w={132} h={214} tilt={1} fill="#ffb52e" shade="#ef8e1d" roof={104} lit={[0, 3]} />
        <House x={478} y={746} w={120} h={150} tilt={-2} fill="#f4573d" shade="#cf3524" roof={84} lit={[0, 1, 2]} />
        <House x={1120} y={746} w={126} h={176} tilt={2} fill="#1fa096" shade="#137a78" roof={92} lit={[1, 2]} />
        <House x={1272} y={740} w={136} h={236} tilt={-1} fill="#b99cf4" shade="#9372dc" roof={110} lit={[0, 1, 3]} />
        <House x={1420} y={750} w={120} h={160} tilt={2} fill="#ff8c6f" shade="#e2553b" roof={84} lit={[0, 2]} />
        <House x={180} y={752} w={124} h={164} tilt={-2} fill="#ffb3bd" shade="#f2869a" roof={88} lit={[1, 2]} />
        <Cut d="M-20 740C200 700 420 730 620 726C760 716 900 716 1020 728C1220 700 1420 716 1620 744V920H-20Z" fill={SNOW[1]} shade={SNOW[2]} dx={0} dy={-10} />
      </Layer>
      <Layer order={3}>
        <Cut d="M-20 806C240 744 540 764 800 764C1060 764 1360 744 1620 806V920H-20Z" fill={SNOW[0]} shade={SNOW[1]} dx={0} dy={-10} />
        <Fir x={86} y={850} s={1.35} />
        <Fir x={1524} y={850} s={1.42} />
        {/* Street lamp */}
        <g transform="translate(560 818)">
          <path d={oval(0, -186, 62)} fill="#ffe08a" opacity="0.28" />
          <path d="M0 0V-160" stroke="#41193f" strokeWidth="10" strokeLinecap="round" />
          <path d="M-16 0h32" stroke="#41193f" strokeWidth="12" strokeLinecap="round" />
          <path d="M-17 -164L-22 -206H22L17 -164Z" fill="#ffe08a" />
          <path d="M-28 -206Q0 -236 28 -206Z" fill="#41193f" />
          <path d="M-24 -210Q0 -234 24 -210Z" fill={SNOW[0]} />
        </g>
      </Layer>
      <g className="scene-snow" fill={dn("#ffffff", "#dfe4ff")}>
        {range(34).map((i) => (
          <circle key={i} cx={(i * 283) % 1600} cy={-20} r={3.5 + (i % 4) * 1.8} style={{ animationDelay: `${-((i * 1.7) % 12)}s`, animationDuration: `${9 + (i % 5) * 1.6}s` }} />
        ))}
      </g>
    </>
  );
}

/* ---------- What happens: a prop next to the hero ---------- */

function LostStar() {
  return (
    <g className="scene-float">
      <g transform="translate(1000 520)">
        <path className="scene-glow" d={oval(0, 0, 92)} fill="#fff1b8" opacity="0.4" />
        <Cut
          d="M0 -66C8 -66 18 -30 24 -26C32 -22 66 -24 68 -15C70 -7 42 14 40 22C38 30 52 62 44 67C37 71 8 50 0 50C-8 50 -37 71 -44 67C-52 62 -38 30 -40 22C-42 14 -70 -7 -68 -15C-66 -24 -32 -22 -24 -26C-18 -30 -8 -66 0 -66Z"
          fill="#ffd34d"
          shade="#f5a623"
          dx={-6}
          dy={-5}
        />
        <ellipse cx="-13" cy="0" rx="4.5" ry="6" fill="#2a1f45" />
        <ellipse cx="13" cy="0" rx="4.5" ry="6" fill="#2a1f45" />
        <path d="M-8 13q8 8 16 0" fill="none" stroke="#2a1f45" strokeWidth="4" strokeLinecap="round" />
        <path d={oval(-24, 10, 6, 4) + oval(24, 10, 6, 4)} fill="#ff8c6f" />
      </g>
      <Star x={918} y={452} r={8} fill="#fff" />
      <Star x={1086} y={598} r={7} delay={0.8} fill="#fff" />
    </g>
  );
}

function SecretDoor() {
  return (
    <g transform="translate(1014 806)">
      <Cut d="M-92 0V-176C-92 -286 92 -286 92 -176V0Z" fill="#8a5a80" shade="#5b2a55" dx={-10} dy={-6} />
      <path d="M-68 0V-172C-68 -252 68 -252 68 -172V0Z" fill="#fff1b8" />
      <path d="M-68 0V-172C-68 -252 68 -252 68 -172V0Z" fill="#ffd34d" className="scene-glow" opacity="0.6" />
      <Star x={-10} y={-150} r={7} fill="#fff" />
      <Star x={16} y={-92} r={5} delay={0.7} fill="#fff" />
      <Cut d="M68 0V-172C68 -224 40 -238 10 -224V22Z" fill="#f4573d" shade="#cf3524" dx={-7} dy={0}>
        <path d="M30 -210V20M50 -220V20" stroke="#cf3524" strokeWidth="4" />
      </Cut>
      <circle cx="24" cy="-92" r="7" fill="#ffd34d" />
      <path d="M-60 0H10L-40 44H-130Z" fill="#fff1b8" opacity="0.5" />
    </g>
  );
}

function Balloon({ x, y, fill, shade }) {
  return (
    <g>
      <path d={`M${x} ${y + 60}Q${x - 14} 660 938 706`} fill="none" stroke="#5b2a55" strokeWidth="3" />
      <Cut d={`M${x} ${y - 58}C${x + 44} ${y - 58} ${x + 54} ${y - 6} ${x + 32} ${y + 28}C${x + 22} ${y + 46} ${x + 8} ${y + 54} ${x} ${y + 56}C${x - 8} ${y + 54} ${x - 22} ${y + 46} ${x - 32} ${y + 28}C${x - 54} ${y - 6} ${x - 44} ${y - 58} ${x} ${y - 58}Z`} fill={fill} shade={shade} />
      <path d={`M${x - 8} ${y + 64}L${x} ${y + 53}L${x + 8} ${y + 64}Z`} fill={shade} />
      <path d={`M${x - 24} ${y - 14}q2 -20 16 -26`} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function Party() {
  const flags = ["#f4573d", "#ffb52e", "#1fa096", "#b99cf4", "#ffb3bd", "#f4573d", "#ffb52e"];
  return (
    <g>
      <path d="M520 470Q800 620 1090 440" fill="none" stroke="#5b2a55" strokeWidth="4" />
      {flags.map((fill, i) => {
        const p = (i + 0.7) / 7.4;
        const x = (1 - p) ** 2 * 520 + 2 * p * (1 - p) * 800 + p * p * 1090;
        const y = (1 - p) ** 2 * 470 + 2 * p * (1 - p) * 620 + p * p * 440;
        return <path key={i} d={`M${x - 20} ${y - 2}h40l-20 44Z`} fill={fill} />;
      })}
      <g className="scene-float">
        <Balloon x={1054} y={516} fill="#b99cf4" shade="#9372dc" />
        <Balloon x={974} y={470} fill="#ffb52e" shade="#ef8e1d" />
        <Balloon x={1016} y={566} fill="#ff8c6f" shade="#e2553b" />
      </g>
      <g className="scene-confetti">
        {range(16).map((i) => (
          <path
            key={i}
            d={`M${540 + ((i * 173) % 540)} ${420 + ((i * 97) % 260)}l12 5l-4 9l-12 -5Z`}
            fill={flags[i % 5]}
            style={{ animationDelay: `${-i * 0.35}s` }}
          />
        ))}
      </g>
    </g>
  );
}

function Sheep({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 34l-4 28M-4 38l-2 28M20 38l4 28M38 32l8 26" stroke="#5b2a55" strokeWidth="9" strokeLinecap="round" />
      <Cut d="M-48 28C-72 22 -72 -8 -50 -14C-52 -40 -20 -50 -6 -36C10 -54 44 -46 46 -24C70 -22 74 10 54 20C50 42 16 48 4 38C-12 50 -42 46 -48 28Z" fill="#fffaf0" shade="#dcd0ee" />
      <Cut d="M-60 -26C-44 -32 -30 -22 -32 0C-34 18 -46 26 -58 22C-70 18 -76 4 -74 -8C-73 -18 -68 -24 -60 -26Z" fill="#8a5a80" shade="#5b2a55" dx={-4} dy={-3} />
      <path d="M-66 -4q4 4 8 0M-50 -4q4 4 8 0" stroke="#fffaf0" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M-36 -22c12 -8 18 -2 18 4c-6 4 -14 4 -18 -4Z" fill="#5b2a55" />
    </g>
  );
}

function CountingSheep() {
  return (
    <g>
      <path d="M560 640Q660 430 800 420Q960 420 1070 610" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 18" />
      <g className="scene-hop"><Sheep x={1030} y={540} s={0.98} /></g>
      <g className="scene-hop" style={{ animationDelay: "-0.9s" }}><Sheep x={590} y={590} s={0.74} /></g>
    </g>
  );
}

/* ---------- Putting it together ---------- */

const PLACES = {
  forest: { Art: Forest, sky: ["#a5e0d6", "#1e1d55"], ink: ["#2a1f45", "#fff7ea"], ground: ["#f2a93a", "#2c4488"] },
  moon: { Art: Moon, sky: ["#5a4bc6", "#161338"], ink: ["#fff7ea", "#fff7ea"], ground: ["#f6c869", "#9f8adf"] },
  sea: { Art: Sea, sky: ["#ffd0ba", "#2a2163"], ink: ["#2a1f45", "#fff7ea"], ground: ["#0f6a7d", "#142a61"] },
  town: { Art: Town, sky: ["#8fbdf5", "#1a1c58"], ink: ["#2a1f45", "#fff7ea"], ground: ["#d5e4fb", "#949fe0"] },
};

const QUESTS = {
  star: { Prop: LostStar, mood: "smile" },
  door: { Prop: SecretDoor, mood: "wow", behind: true },
  party: { Prop: Party, mood: "happy", behind: true },
  sleep: { Prop: CountingSheep, mood: "wow" },
};

// Colours a page needs to sit on top of a place, as CSS variables.
export const placeStyle = (place) => {
  const { sky, ink, ground } = PLACES[place] || PLACES.forest;
  return { "--place-sky": dn(...sky), "--place-ink": dn(...ink), "--place-ground": dn(...ground) };
};

// A whole picture: hero + place + what happens. `still` turns off all motion,
// for covers in a list. Without a `hero` the place is empty. It is decorative
// unless it gets a `title`.
export default function Scene({ hero = "funke", place = "forest", quest, mood, prop, still = false, title, className = "" }) {
  const { Art } = PLACES[place] || PLACES.forest;
  const event = QUESTS[quest];
  // At sea the door has no ground behind the boat, so it floats beside it.
  const isBehind = event?.behind && !(place === "sea" && quest === "door");
  const scale = 1.32;
  const atSea = place === "sea";
  const feet = atSea ? 772 : 812;

  const heroArt = hero && (
    <g className={atSea ? "scene-bob" : undefined}>
      {isBehind && <event.Prop />}
      {!atSea && <path d={oval(806, feet - 6, 150, 17)} fill="#2a1f45" opacity="0.16" />}
      <g key={hero} className="scene-hero">
        <g transform={`translate(${800 - 120 * scale} ${feet - 250 * scale}) scale(${scale})`}>
          <CharacterArt name={hero} mood={mood || event?.mood} prop={prop} />
        </g>
      </g>
      {atSea && <PaperBoat />}
      {event && !isBehind && (
        <g key={quest} className="scene-prop">
          {event.behind ? <g transform="translate(64 -16)"><event.Prop /></g> : <event.Prop />}
        </g>
      )}
    </g>
  );

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className={`scene ${still ? "scene-still" : ""} ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g key={place}>
        {atSea ? <Art>{heroArt}</Art> : <Art />}
      </g>
      {!atSea && heroArt}
    </svg>
  );
}
