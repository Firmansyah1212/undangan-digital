// Seni botanical SVG untuk tema Sage Botanical (Luxury Garden Wedding): eucalyptus, olive, fern, mawar putih,
// peony, ranunculus, baby's breath, bunga liar, dan line art emas. Digambar sekali di <BotDefs />, dipakai
// berulang lewat <use>. Deterministik (tanpa Math.random) agar aman untuk SSR / hydration.

const f = (n) => Math.round(n * 10) / 10;

const PAL = {
  sage: ["#44633f", "#7a9b72", "#bcd3b2"],
  olive: ["#33421f", "#5b713c", "#9bb06f"],
  euc: ["#58796c", "#93b2a5", "#d3e3dc"],
  fern: ["#36542f", "#689063", "#a8c99f"],
  wr: ["#cfc9b6", "#f5f1e6", "#ffffff"],
  iv: ["#d4c7a8", "#f3ead4", "#fffaf0"],
  champ: ["#aa8c58", "#d9c18f", "#f6e8c8"],
  cream: ["#d9cdb4", "#f4ecd9", "#fffcf4"],
  blush: ["#d6b3ad", "#f0d3cc", "#fcece7"],
};

function Gradients() {
  return (
    <>
      {Object.entries(PAL).map(([k, [a, b, c]]) => (
        <linearGradient key={k} id={`sb-p-${k}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={a} />
          <stop offset=".55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      ))}
      {Object.entries({ sage: PAL.sage, fern: PAL.fern, olive: PAL.olive }).map(([k, [a, b, c]]) => (
        <linearGradient key={`h${k}`} id={`sb-h-${k}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={a} />
          <stop offset=".6" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      ))}
      <radialGradient id="sb-shade" cx=".5" cy=".5" r=".5">
        <stop offset=".55" stopColor="rgba(40,35,15,0)" />
        <stop offset="1" stopColor="rgba(40,35,15,.26)" />
      </radialGradient>
      <radialGradient id="sb-fruit" cx=".35" cy=".3" r=".8">
        <stop offset="0" stopColor="#a0b062" />
        <stop offset="1" stopColor="#4d5c2a" />
      </radialGradient>
      <linearGradient id="sb-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#9a7432" />
        <stop offset=".4" stopColor="#ecd9a2" />
        <stop offset=".7" stopColor="#b8924a" />
        <stop offset="1" stopColor="#dcc487" />
      </linearGradient>
    </>
  );
}

function roundPetal(L, W) {
  return `M0,0 C${f(-W)},${f(-L * 0.2)} ${f(-W * 1.05)},${f(-L * 0.86)} ${f(-W * 0.36)},${f(-L * 0.985)} Q0,${f(-L * 1.05)} ${f(W * 0.36)},${f(-L * 0.985)} C${f(W * 1.05)},${f(-L * 0.86)} ${f(W)},${f(-L * 0.2)} 0,0Z`;
}
function ruffPetal(L, W) {
  const y = -L * 0.9;
  const xs = [-W * 0.78, -W * 0.39, 0, W * 0.39, W * 0.78];
  let d = `M0,0 C${f(-W * 1.15)},${f(-L * 0.15)} ${f(-W * 1.25)},${f(-L * 0.7)} ${f(xs[0])},${f(y)}`;
  for (let i = 1; i < xs.length; i++) d += ` Q${f((xs[i - 1] + xs[i]) / 2)},${f(y - L * 0.2 - (i % 2) * L * 0.04)} ${f(xs[i])},${f(y)}`;
  return `${d} C${f(W * 1.25)},${f(-L * 0.7)} ${f(W * 1.15)},${f(-L * 0.15)} 0,0Z`;
}

function Bloom({ id, rings, c, shape = "round", center }) {
  const out = [];
  rings.forEach((r, k) => {
    if (k > 0) out.push(<circle key={`s${k}`} r={f(r.L * 1.05 + r.r0)} fill="url(#sb-shade)" />);
    const d = shape === "ruff" ? ruffPetal(r.L, r.W) : roundPetal(r.L, r.W);
    for (let i = 0; i < r.n; i++) {
      out.push(
        <g key={`${k}-${i}`} transform={`rotate(${f((360 / r.n) * i + r.off)}) translate(0,${-r.r0})`}>
          <path d={d} fill={`url(#sb-p-${c})`} stroke="rgba(120,110,80,.22)" strokeWidth=".5" />
          <path d={`M0,${f(-r.L * 0.12)} Q${f(r.L * 0.02)},${f(-r.L * 0.5)} 0,${f(-r.L * 0.74)}`} fill="none" stroke="rgba(90,80,50,.18)" strokeWidth=".7" strokeLinecap="round" />
        </g>
      );
    }
  });
  return (
    <g id={id}>
      <ellipse cx="2" cy="4" rx="48" ry="44" fill="rgba(30,35,15,.14)" />
      {out}
      {center}
    </g>
  );
}

const ROSE = [
  { n: 7, L: 46, W: 25, r0: 3, off: 0 },
  { n: 6, L: 38, W: 22, r0: 3, off: 24 },
  { n: 5, L: 30, W: 18, r0: 2, off: 48 },
  { n: 4, L: 22, W: 14, r0: 1.5, off: 12 },
  { n: 3, L: 15, W: 10, r0: 1, off: 70 },
];
const PEONY = [
  { n: 9, L: 49, W: 27, r0: 3, off: 0 },
  { n: 8, L: 42, W: 25, r0: 3, off: 20 },
  { n: 8, L: 35, W: 21, r0: 2, off: 8 },
  { n: 7, L: 28, W: 17, r0: 2, off: 30 },
  { n: 6, L: 21, W: 13, r0: 1.5, off: 14 },
  { n: 5, L: 14, W: 9, r0: 1, off: 40 },
];
const RAN = [
  { n: 10, L: 36, W: 20, r0: 4, off: 0 },
  { n: 9, L: 31, W: 18, r0: 3, off: 18 },
  { n: 8, L: 26, W: 15, r0: 3, off: 6 },
  { n: 7, L: 21, W: 12, r0: 2, off: 26 },
  { n: 6, L: 16, W: 9.5, r0: 2, off: 10 },
  { n: 5, L: 11, W: 7, r0: 1, off: 34 },
];
const roseCenter = (
  <g>
    <circle r="6" fill="rgba(60,50,20,.3)" />
    <path d="M0,0 m-1.6,0 a1.6,1.6 0 1 1 3.2,0 a3.4,3.4 0 1 1 -6.8,0 a5.2,5.2 0 1 1 10.4,0" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth=".7" />
  </g>
);
const peonyCenter = (
  <g>
    <circle r="5" fill="rgba(70,60,20,.28)" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={f(Math.cos(a) * 3.6)} cy={f(Math.sin(a) * 3.6)} r=".9" fill="#e5c76a" />;
    })}
  </g>
);

// fern: batang utama melengkung + anak daun mengecil
function Fern({ id }) {
  const leaflets = [];
  const N = 18;
  for (let k = 0; k < N; k++) {
    const t = k / (N - 1);
    const y = -t * 130;
    const x = Math.sin(t * Math.PI * 0.8) * 14;
    const l = 4 + 28 * Math.pow(1 - t, 0.85);
    const w = l * 0.2;
    const d = `M0,0 C${f(l * 0.3)},${f(-w)} ${f(l * 0.7)},${f(-w)} ${f(l)},0 C${f(l * 0.7)},${f(w)} ${f(l * 0.3)},${f(w)} 0,0Z`;
    [-1, 1].forEach((side) => {
      leaflets.push(
        <path key={`${k}${side}`} d={d} fill="url(#sb-h-fern)" stroke="rgba(255,255,255,.14)" strokeWidth=".3" transform={`translate(${f(x)},${f(y)}) scale(${side},1) rotate(${f(-58 - t * 12)})`} />
      );
    });
  }
  return (
    <g id={id}>
      <path d={`M0,0 Q14,-70 ${f(Math.sin(0.8 * Math.PI) * 14)},-130`} fill="none" stroke="#4e6e47" strokeWidth="1.3" strokeLinecap="round" />
      {leaflets}
    </g>
  );
}

// cabang eucalyptus: daun bulat berpasangan
function Eucalyptus({ id }) {
  const leaves = [];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 4 + t * 108;
    const y = Math.sin(t * 2.2) * -9;
    const s = 1.1 - t * 0.5;
    leaves.push(
      <g key={i} transform={`translate(${f(x)},${f(y)})`}>
        <ellipse cx="2" cy={f(-7 * s - 1)} rx={f(8.5 * s)} ry={f(7 * s)} fill="url(#sb-p-euc)" stroke="rgba(255,255,255,.3)" strokeWidth=".4" transform="rotate(-18)" />
        <ellipse cx="2" cy={f(7 * s + 1)} rx={f(8 * s)} ry={f(6.6 * s)} fill="url(#sb-p-euc)" stroke="rgba(255,255,255,.3)" strokeWidth=".4" transform="rotate(14)" />
      </g>
    );
  }
  return (
    <g id={id}>
      <path d="M0,2 Q40,-20 112,-2" stroke="#6b8077" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {leaves}
    </g>
  );
}

// ranting olive: daun lonjong sempit + buah olive
function Olive({ id }) {
  const els = [];
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const x = 8 + t * 100;
    const y = Math.sin(t * 1.8) * -7;
    const l = 24 - t * 9;
    const d = `M0,0 C${f(l * 0.3)},-4.2 ${f(l * 0.75)},-4.2 ${f(l)},0 C${f(l * 0.75)},4.2 ${f(l * 0.3)},4.2 0,0Z`;
    els.push(<path key={`a${i}`} d={d} fill="url(#sb-h-olive)" stroke="rgba(255,255,255,.18)" strokeWidth=".3" transform={`translate(${f(x)},${f(y)}) rotate(-38)`} />);
    els.push(<path key={`b${i}`} d={d} fill="url(#sb-h-olive)" stroke="rgba(255,255,255,.18)" strokeWidth=".3" transform={`translate(${f(x)},${f(y)}) rotate(38)`} />);
    if (i === 2 || i === 4 || i === 6) els.push(<ellipse key={`o${i}`} cx={f(x + 2)} cy={f(y + 9)} rx="3.1" ry="4.3" fill="url(#sb-fruit)" stroke="rgba(40,50,20,.4)" strokeWidth=".3" />);
  }
  return (
    <g id={id}>
      <path d="M0,0 Q36,-16 112,-6" stroke="#5c6b3d" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {els}
    </g>
  );
}

function Leaf({ id }) {
  return (
    <g id={id}>
      <path d="M0,0 C8,-9 24,-9 34,0 C24,9 8,9 0,0Z" fill="url(#sb-h-sage)" stroke="rgba(255,255,255,.18)" strokeWidth=".4" />
      <path d="M2,0 L31,0" stroke="rgba(255,255,255,.3)" strokeWidth=".6" />
    </g>
  );
}

// daun cat air: tumpukan dua daun lembut transparan
function WLeaf({ id }) {
  return (
    <g id={id}>
      <path d="M0,0 C14,-18 46,-18 64,0 C46,18 14,18 0,0Z" fill="url(#sb-h-sage)" opacity=".34" />
      <path d="M4,2 C18,-12 44,-12 60,-1 C44,12 18,12 4,2Z" fill="url(#sb-h-fern)" opacity=".28" />
      <path d="M2,0 L60,0" stroke="rgba(255,255,255,.35)" strokeWidth=".8" />
    </g>
  );
}

function Breath({ id }) {
  const stems = [];
  const dots = [];
  function branch(x, y, ang, len, depth, seed) {
    const x2 = x + Math.sin(ang) * len;
    const y2 = y - Math.cos(ang) * len;
    stems.push(<path key={`s${seed}`} d={`M${f(x)},${f(y)} L${f(x2)},${f(y2)}`} stroke="#8f9a78" strokeWidth={f(0.6 + depth * 0.2)} strokeLinecap="round" fill="none" />);
    if (depth === 0) {
      for (let k = 0; k < 5; k++) {
        const aa = ang + (k - 2) * 0.55;
        const ll = 5 + (k % 2) * 3;
        dots.push(<circle key={`d${seed}-${k}`} cx={f(x2 + Math.sin(aa) * ll)} cy={f(y2 - Math.cos(aa) * ll)} r={f(1.5 + (k % 3) * 0.35)} fill="#fffdf7" stroke="rgba(170,160,120,.35)" strokeWidth=".3" />);
      }
      dots.push(<circle key={`dc${seed}`} cx={f(x2)} cy={f(y2)} r="1.9" fill="#fffdf7" />);
      return;
    }
    branch(x2, y2, ang - 0.5 - depth * 0.05, len * 0.62, depth - 1, seed * 3 + 1);
    branch(x2, y2, ang + 0.5 + depth * 0.05, len * 0.62, depth - 1, seed * 3 + 2);
    branch(x, y, ang + (depth % 2 ? 0.2 : -0.2), len * 0.5, depth - 1, seed * 3 + 3);
  }
  branch(0, 0, 0, 26, 3, 1);
  return <g id={id}>{stems}{dots}</g>;
}

// bunga liar: tiga tangkai, bunga 5 kelopak kecil
function Wild({ id }) {
  const flower = (x, y, r, c, k) => (
    <g key={k} transform={`translate(${x},${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cy={f(-r * 0.85)} rx={f(r * 0.5)} ry={f(r * 0.85)} fill={`url(#sb-p-${c})`} stroke="rgba(120,110,80,.3)" strokeWidth=".3" transform={`rotate(${a})`} />
      ))}
      <circle r={f(r * 0.3)} fill="#e0c26a" />
    </g>
  );
  return (
    <g id={id}>
      <path d="M0,0 C4,-14 -2,-30 6,-46" stroke="#6d8566" strokeWidth=".9" fill="none" />
      <path d="M0,0 C-8,-12 -16,-22 -22,-36" stroke="#6d8566" strokeWidth=".9" fill="none" />
      <path d="M0,0 C10,-10 20,-16 28,-30" stroke="#6d8566" strokeWidth=".9" fill="none" />
      {flower(6, -48, 6, "wr", 1)}
      {flower(-22, -38, 5, "champ", 2)}
      {flower(28, -32, 5.4, "cream", 3)}
      <path d="M2,-16 c6,-4 10,-2 12,2 M-6,-20 c-6,-3 -10,0 -11,4" stroke="#6d8566" strokeWidth=".7" fill="none" />
    </g>
  );
}

// ranting daun line art emas (hiasan pemisah)
function GoldSprig({ id }) {
  const lv = [];
  for (let i = 0; i < 5; i++) {
    const x = 14 + i * 18;
    const y = -Math.sin((i / 4) * 1.6) * 4;
    lv.push(<path key={`a${i}`} d={`M0,0 C5,-5 12,-5 17,0 C12,5 5,5 0,0Z`} transform={`translate(${x},${f(y)}) rotate(${-40 - i * 3}) scale(${f(1.1 - i * 0.1)})`} />);
    lv.push(<path key={`b${i}`} d={`M0,0 C5,-5 12,-5 17,0 C12,5 5,5 0,0Z`} transform={`translate(${x},${f(y)}) rotate(${40 + i * 3}) scale(${f(1.1 - i * 0.1)})`} />);
  }
  return (
    <g id={id} fill="none" stroke="url(#sb-gold)" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0,0 Q50,-7 108,-3" />
      {lv}
      <circle cx="112" cy="-3" r="2.2" />
    </g>
  );
}

export function BotDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <Gradients />
        <Bloom id="sb-rose-w" rings={ROSE} c="wr" center={roseCenter} />
        <Bloom id="sb-rose-i" rings={ROSE} c="iv" center={roseCenter} />
        <Bloom id="sb-peony" rings={PEONY} c="wr" shape="ruff" center={peonyCenter} />
        <Bloom id="sb-peony-b" rings={PEONY} c="blush" shape="ruff" center={peonyCenter} />
        <Bloom id="sb-ran-c" rings={RAN} c="champ" center={null} />
        <Bloom id="sb-ran-w" rings={RAN} c="cream" center={null} />
        <Fern id="sb-fern" />
        <Eucalyptus id="sb-euc" />
        <Olive id="sb-olive" />
        <Leaf id="sb-leaf" />
        <WLeaf id="sb-wleaf" />
        <Breath id="sb-bb" />
        <Wild id="sb-wild" />
        <GoldSprig id="sb-gsprig" />
      </defs>
    </svg>
  );
}

const U = ({ h, x, y, r = 0, s = 1, flip }) => (
  <use href={`#sb-${h}`} transform={`translate(${x},${y}) rotate(${r}) scale(${flip ? -s : s},${s})`} />
);

// Rangkaian asimetris besar (sudut kiri atas), 300x300. Pantulkan/putar lewat CSS.
export function BotCluster({ className = "" }) {
  return (
    <svg className={`sb-art ${className}`} viewBox="0 0 300 300" aria-hidden="true" focusable="false">
      <U h="wleaf" x="6" y="170" r="-70" s="1.5" />
      <U h="wleaf" x="30" y="30" r="30" s="1.4" />
      <U h="fern" x="40" y="250" r="-10" s="1.05" />
      <U h="fern" x="120" y="40" r="100" s=".95" />
      <U h="euc" x="2" y="190" r="-62" s="1.3" />
      <U h="euc" x="40" y="14" r="22" s="1.25" />
      <U h="olive" x="60" y="130" r="40" s="1.1" />
      <U h="olive" x="150" y="40" r="10" s="1" />
      <U h="leaf" x="100" y="86" r="40" s="1.1" />
      <U h="leaf" x="70" y="150" r="74" s="1" />
      <U h="peony" x="86" y="96" r="12" s=".92" />
      <U h="rose-w" x="38" y="150" r="-10" s=".66" />
      <U h="ran-c" x="140" y="62" s=".5" />
      <U h="rose-i" x="46" y="60" r="20" s=".52" />
      <U h="ran-w" x="118" y="140" s=".38" />
      <U h="wild" x="168" y="30" r="56" s=".9" />
      <U h="wild" x="22" y="236" r="-20" s=".9" />
      <U h="bb" x="12" y="276" r="-20" s="1" />
      <U h="bb" x="196" y="16" r="66" s=".9" />
      <U h="bb" x="90" y="190" r="30" s=".7" />
    </svg>
  );
}

// Sprig kecil untuk sudut foto profil, 180x160.
export function BotSprig({ className = "" }) {
  return (
    <svg className={`sb-art ${className}`} viewBox="0 0 180 160" aria-hidden="true" focusable="false">
      <U h="wleaf" x="4" y="100" r="-55" s="1.1" />
      <U h="euc" x="6" y="120" r="-58" s="1" />
      <U h="fern" x="30" y="150" r="-6" s=".7" />
      <U h="leaf" x="66" y="60" r="-60" s="1" />
      <U h="rose-w" x="66" y="100" r="10" s=".6" />
      <U h="ran-c" x="102" y="74" s=".36" />
      <U h="wild" x="120" y="110" r="30" s=".7" />
      <U h="bb" x="10" y="140" r="-30" s=".8" />
    </svg>
  );
}

// Rangkaian lebar untuk penutup / dasar cover, 360x170.
export function BotSpray({ className = "" }) {
  return (
    <svg className={`sb-art ${className}`} viewBox="0 0 360 170" aria-hidden="true" focusable="false">
      <U h="wleaf" x="-6" y="140" r="-18" s="1.5" />
      <U h="wleaf" x="366" y="140" r="-162" s="1.5" />
      <U h="fern" x="46" y="168" r="-24" s=".9" />
      <U h="fern" x="314" y="168" r="24" s=".9" />
      <U h="euc" x="-4" y="140" r="-14" s="1.35" />
      <U h="euc" x="364" y="140" r="-166" s="1.35" />
      <U h="olive" x="120" y="130" r="-150" s="1" />
      <U h="olive" x="240" y="130" r="-30" s="1" />
      <U h="leaf" x="150" y="120" r="-120" s="1" />
      <U h="leaf" x="210" y="120" r="-60" s="1" />
      <U h="peony" x="180" y="108" r="6" s="1.05" />
      <U h="rose-w" x="118" y="132" r="20" s=".66" />
      <U h="rose-i" x="244" y="132" r="-14" s=".62" />
      <U h="ran-c" x="86" y="146" s=".4" />
      <U h="ran-w" x="276" y="146" s=".4" />
      <U h="wild" x="150" y="150" r="-8" s=".8" />
      <U h="wild" x="214" y="150" r="8" s=".8" />
      <U h="bb" x="34" y="150" r="-30" s="1.1" />
      <U h="bb" x="326" y="150" r="30" s="1.1" />
      <U h="bb" x="180" y="60" s=".9" />
    </svg>
  );
}

// Pemisah botanical line art emas (simetris).
export function BotDivider({ className = "" }) {
  return (
    <svg className={`sb-div ${className}`} viewBox="0 0 260 30" aria-hidden="true" focusable="false">
      <g transform="translate(130,16) scale(-1,1)"><use href="#sb-gsprig" /></g>
      <g transform="translate(130,16)"><use href="#sb-gsprig" /></g>
      <path d="M130,8 l5,8 l-5,8 l-5,-8z" fill="none" stroke="url(#sb-gold)" strokeWidth=".9" />
    </svg>
  );
}

// Monogram: karangan daun olive emas + inisial.
export function BotMono({ a = "", b = "", className = "" }) {
  const leaves = [];
  for (let side = 0; side < 2; side++) {
    for (let k = 0; k < 8; k++) {
      const ang = 112 + k * 14;
      const t = ((side ? 180 - ang : ang) * Math.PI) / 180;
      const x = 60 + Math.cos(t) * 50;
      const y = 60 + Math.sin(t) * 50;
      const rot = (side ? -1 : 1) * (ang + 90) + (side ? 180 : 0);
      leaves.push(
        <g key={`${side}-${k}`} transform={`translate(${f(x)},${f(y)}) rotate(${f(rot)})`}>
          <path d="M0,0 C4,-3.4 9,-3.4 13,0 C9,3.4 4,3.4 0,0Z" transform="rotate(-42)" />
          <path d="M0,0 C4,-3.4 9,-3.4 13,0 C9,3.4 4,3.4 0,0Z" transform="rotate(42)" />
        </g>
      );
    }
  }
  return (
    <svg className={`sb-mono ${className}`} viewBox="0 0 120 120" role="img" aria-label={`Monogram ${a} dan ${b}`} fill="none" stroke="url(#sb-gold)" strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="60" r="38" strokeWidth="1.1" />
      {leaves}
      <text x="45" y="68" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="28" fill="url(#sb-gold)" stroke="none">{a}</text>
      <text x="60" y="64" textAnchor="middle" fontFamily="Dancing Script, cursive" fontSize="14" fill="url(#sb-gold)" stroke="none">&amp;</text>
      <text x="75" y="68" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="28" fill="url(#sb-gold)" stroke="none">{b}</text>
    </svg>
  );
}

// ikon minimalis champagne gold
export function GoldIcon({ kind }) {
  const common = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "url(#sb-gold)", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...common}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>;
  return <svg {...common}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>;
}
