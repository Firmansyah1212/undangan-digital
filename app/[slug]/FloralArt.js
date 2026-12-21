// Seni bunga SVG untuk tema Enchanted Floral Royale.
// Semua bunga digambar sekali di <FloralDefs /> (mawar, peoni, ranunculus, hydrangea, baby's breath,
// eucalyptus, daun, ornamen emas), lalu dipakai berulang lewat <use>. Hasilnya ringan: tidak ada gambar,
// tidak ada filter berat, dan perhitungannya deterministik (aman untuk SSR / hydration).

const f = (n) => Math.round(n * 10) / 10;

// ---------------- palet gradien (dasar -> tengah -> ujung kelopak) ----------------
const PALETTES = {
  burg: ["#2e0610", "#6a1628", "#a23a4e"],
  wine: ["#3d0b19", "#7d1d33", "#b5495e"],
  dusty: ["#8d4a58", "#c4808e", "#ebbac3"],
  blush: ["#cf9ea3", "#efc6c6", "#fdebe6"],
  ivory: ["#cdbb97", "#f1e6cc", "#fffaf0"],
  champ: ["#a98a58", "#d8bf90", "#f6e8c8"],
  peach: ["#cf8f7b", "#edb9a3", "#fbdccb"],
  hyd1: ["#a97a8b", "#d3a9b8", "#f3dde3"],
  hyd2: ["#9d8fb4", "#c7b9d6", "#e8e0f0"],
  hyd3: ["#c58f9a", "#e6bcc4", "#fbe7ea"],
  leaf: ["#243d2f", "#436350", "#76997f"],
  sage: ["#62806f", "#95b09b", "#cadccb"],
};

// ---------------- bentuk kelopak ----------------
function roundPetal(L, W) {
  return `M0,0 C${f(-W)},${f(-L * 0.2)} ${f(-W * 1.05)},${f(-L * 0.86)} ${f(-W * 0.36)},${f(-L * 0.985)} Q0,${f(-L * 1.05)} ${f(W * 0.36)},${f(-L * 0.985)} C${f(W * 1.05)},${f(-L * 0.86)} ${f(W)},${f(-L * 0.2)} 0,0Z`;
}
function ruffPetal(L, W) {
  // ujung kelopak bergelombang (peoni)
  const y = -L * 0.9;
  const xs = [-W * 0.78, -W * 0.39, 0, W * 0.39, W * 0.78];
  let d = `M0,0 C${f(-W * 1.15)},${f(-L * 0.15)} ${f(-W * 1.25)},${f(-L * 0.7)} ${f(xs[0])},${f(y)}`;
  for (let i = 1; i < xs.length; i++) {
    d += ` Q${f((xs[i - 1] + xs[i]) / 2)},${f(y - L * 0.2 - (i % 2) * L * 0.04)} ${f(xs[i])},${f(y)}`;
  }
  d += ` C${f(W * 1.25)},${f(-L * 0.7)} ${f(W * 1.15)},${f(-L * 0.15)} 0,0Z`;
  return d;
}
function crease(L) {
  return `M0,${f(-L * 0.12)} Q${f(L * 0.02)},${f(-L * 0.5)} 0,${f(-L * 0.74)}`;
}

function Petal({ d, c, L, ang, r0, key_ }) {
  return (
    <g key={key_} transform={`rotate(${f(ang)}) translate(0,${f(-r0)})`}>
      <path d={d} fill={`url(#fr-p-${c})`} stroke="rgba(255,255,255,.2)" strokeWidth=".5" />
      <path d={crease(L)} fill="none" stroke="rgba(40,0,12,.2)" strokeWidth=".7" strokeLinecap="round" />
      <ellipse cx="0" cy={f(-L * 0.9)} rx={f(L * 0.2)} ry={f(L * 0.07)} fill="rgba(255,255,255,.2)" />
    </g>
  );
}

// rings: [{ n, L, W, r0, off }], luar -> dalam
function Bloom({ id, rings, color, shape = "round", center }) {
  const out = [];
  rings.forEach((r, k) => {
    if (k > 0) {
      out.push(<circle key={`sh${k}`} cx="0" cy="0" r={f(r.L * 1.05 + r.r0)} fill="url(#fr-shade)" />);
    }
    const d = shape === "ruff" ? ruffPetal(r.L, r.W) : roundPetal(r.L, r.W);
    for (let i = 0; i < r.n; i++) {
      const ang = (360 / r.n) * i + (r.off || 0);
      out.push(<Petal key={`p${k}-${i}`} d={d} c={Array.isArray(color) ? color[Math.min(k, color.length - 1)] : color} L={r.L} ang={ang} r0={r.r0 || 0} key_={`p${k}-${i}`} />);
    }
  });
  return (
    <g id={id}>
      <ellipse cx="2" cy="4" rx="50" ry="46" fill="rgba(20,0,8,.12)" />
      {out}
      {center}
    </g>
  );
}

const roseRings = [
  { n: 7, L: 46, W: 25, r0: 3, off: 0 },
  { n: 6, L: 38, W: 22, r0: 3, off: 24 },
  { n: 5, L: 30, W: 18, r0: 2, off: 48 },
  { n: 4, L: 22, W: 14, r0: 1.5, off: 12 },
  { n: 3, L: 15, W: 10, r0: 1, off: 70 },
];
const roseCenter = (
  <g>
    <circle cx="0" cy="0" r="6" fill="rgba(30,0,10,.38)" />
    <path d="M0,0 m-1.6,0 a1.6,1.6 0 1 1 3.2,0 a3.4,3.4 0 1 1 -6.8,0 a5.2,5.2 0 1 1 10.4,0" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth=".7" />
  </g>
);
const peonyRings = [
  { n: 9, L: 49, W: 27, r0: 3, off: 0 },
  { n: 8, L: 42, W: 25, r0: 3, off: 20 },
  { n: 8, L: 35, W: 21, r0: 2, off: 8 },
  { n: 7, L: 28, W: 17, r0: 2, off: 30 },
  { n: 6, L: 21, W: 13, r0: 1.5, off: 14 },
  { n: 5, L: 14, W: 9, r0: 1, off: 40 },
];
const peonyCenter = (
  <g>
    <circle cx="0" cy="0" r="5" fill="rgba(60,10,20,.3)" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={f(Math.cos(a) * 3.6)} cy={f(Math.sin(a) * 3.6)} r=".9" fill="#e8c76a" />;
    })}
  </g>
);
const ranRings = [
  { n: 10, L: 36, W: 20, r0: 4, off: 0 },
  { n: 9, L: 31, W: 18, r0: 3, off: 18 },
  { n: 8, L: 26, W: 15, r0: 3, off: 6 },
  { n: 7, L: 21, W: 12, r0: 2, off: 26 },
  { n: 6, L: 16, W: 9.5, r0: 2, off: 10 },
  { n: 5, L: 11, W: 7, r0: 1, off: 34 },
];
const ranCenter = (
  <g>
    <circle cx="0" cy="0" r="4.5" fill="rgba(80,50,20,.28)" />
    <path d="M0,0 m-1,0 a1,1 0 1 1 2,0 a2.4,2.4 0 1 1 -4.8,0 a3.8,3.8 0 1 1 7.6,0" fill="none" stroke="rgba(255,255,255,.32)" strokeWidth=".6" />
  </g>
);

// hydrangea: kubah floret 4 kelopak
function Hydrangea({ id }) {
  const els = [];
  const N = 34;
  for (let i = 0; i < N; i++) {
    const rr = Math.sqrt((i + 0.5) / N) * 40;
    const a = i * 2.39996;
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr * 0.92;
    const c = ["hyd1", "hyd2", "hyd3"][i % 3];
    const r = 7.2 - (rr / 40) * 1.6;
    const rot = (i * 37) % 90;
    els.push(
      <g key={i} transform={`translate(${f(x)},${f(y)}) rotate(${rot})`}>
        {[0, 90, 180, 270].map((q) => (
          <ellipse key={q} cx="0" cy={f(-r * 0.62)} rx={f(r * 0.62)} ry={f(r * 0.78)} fill={`url(#fr-p-${c})`} stroke="rgba(255,255,255,.28)" strokeWidth=".35" transform={`rotate(${q})`} />
        ))}
        <circle cx="0" cy="0" r={f(r * 0.2)} fill="#f4e7b8" />
      </g>
    );
  }
  return (
    <g id={id}>
      <ellipse cx="2" cy="4" rx="46" ry="42" fill="rgba(20,0,8,.1)" />
      {els}
    </g>
  );
}

// baby's breath: cabang halus + bintik putih
function Breath({ id }) {
  const stems = [];
  const dots = [];
  function branch(x, y, ang, len, depth, seed) {
    const x2 = x + Math.sin(ang) * len;
    const y2 = y - Math.cos(ang) * len;
    stems.push(<path key={`s${seed}`} d={`M${f(x)},${f(y)} L${f(x2)},${f(y2)}`} stroke="#9a9a78" strokeWidth={f(0.6 + depth * 0.2)} strokeLinecap="round" fill="none" />);
    if (depth === 0) {
      for (let k = 0; k < 5; k++) {
        const aa = ang + (k - 2) * 0.55;
        const ll = 5 + (k % 2) * 3;
        dots.push(<circle key={`d${seed}-${k}`} cx={f(x2 + Math.sin(aa) * ll)} cy={f(y2 - Math.cos(aa) * ll)} r={f(1.5 + (k % 3) * 0.35)} fill="#fffdf7" stroke="rgba(180,160,120,.35)" strokeWidth=".3" />);
      }
      dots.push(<circle key={`dc${seed}`} cx={f(x2)} cy={f(y2)} r="1.9" fill="#fffdf7" />);
      return;
    }
    branch(x2, y2, ang - 0.5 - depth * 0.05, len * 0.62, depth - 1, seed * 3 + 1);
    branch(x2, y2, ang + 0.5 + depth * 0.05, len * 0.62, depth - 1, seed * 3 + 2);
    branch(x, y, ang + (depth % 2 ? 0.2 : -0.2), len * 0.5, depth - 1, seed * 3 + 3);
  }
  branch(0, 0, 0, 26, 3, 1);
  return (
    <g id={id}>
      {stems}
      {dots}
    </g>
  );
}

// eucalyptus: batang melengkung + daun bulat berpasangan
function Eucalyptus({ id }) {
  const leaves = [];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 4 + t * 108;
    const y = Math.sin(t * 2.2) * -9;
    const s = 1.1 - t * 0.5;
    const rx = 8.5 * s;
    const ry = 7 * s;
    leaves.push(
      <g key={i} transform={`translate(${f(x)},${f(y)})`}>
        <ellipse cx={f(2)} cy={f(-ry - 1)} rx={f(rx)} ry={f(ry)} fill="url(#fr-p-sage)" stroke="rgba(255,255,255,.25)" strokeWidth=".4" transform="rotate(-18)" />
        <ellipse cx={f(2)} cy={f(ry + 1)} rx={f(rx * 0.95)} ry={f(ry * 0.95)} fill="url(#fr-p-sage)" stroke="rgba(255,255,255,.25)" strokeWidth=".4" transform="rotate(14)" />
      </g>
    );
  }
  return (
    <g id={id}>
      <path d="M0,0 Q40,-22 112,-4" stroke="#6b7f66" strokeWidth="1.4" fill="none" strokeLinecap="round" transform="translate(0,2)" />
      {leaves}
    </g>
  );
}

function LeafShape({ id }) {
  return (
    <g id={id}>
      <path d="M0,0 C8,-9 24,-9 34,0 C24,9 8,9 0,0Z" fill="url(#fr-p-leafh)" stroke="rgba(255,255,255,.15)" strokeWidth=".4" />
      <path d="M2,0 L31,0" stroke="rgba(255,255,255,.28)" strokeWidth=".6" />
    </g>
  );
}

// ornamen sudut emas (filigree) untuk pojok kiri atas, ukuran 100x100
function GoldCorner({ id }) {
  return (
    <g id={id} fill="none" stroke="url(#fr-gold-line)" strokeLinecap="round">
      <path d="M3,98 L3,3 L98,3" strokeWidth="1.6" />
      <path d="M9,98 L9,9 L98,9" strokeWidth=".7" />
      <path d="M16,70 C16,34 34,16 70,16" strokeWidth="1" />
      <path d="M24,24 c-8,-1 -12,-9 -6,-14 c5,-4 12,0 11,6 c-1,5 -7,5 -8,1" strokeWidth="1.2" />
      <path d="M34,34 c-10,-2 -14,-14 -4,-18 M34,34 c-2,-10 -14,-14 -18,-4" strokeWidth="1" />
      <path d="M44,22 c6,-8 16,-6 18,2 c1,6 -6,9 -10,5" strokeWidth="1" />
      <path d="M22,44 c-8,6 -6,16 2,18 c6,1 9,-6 5,-10" strokeWidth="1" />
      <circle cx="54" cy="12" r="1.6" fill="url(#fr-gold-fill)" stroke="none" />
      <circle cx="12" cy="54" r="1.6" fill="url(#fr-gold-fill)" stroke="none" />
      <path d="M60,8 c3,-3 7,-3 10,0 M8,60 c-3,3 -3,7 0,10" strokeWidth=".9" />
      <path d="M72,6 l6,0 M6,72 l0,6" strokeWidth="1.4" />
      <path d="M44,44 l5,-5 l5,5 l-5,5z" fill="url(#fr-gold-fill)" stroke="none" />
    </g>
  );
}

function Gradients() {
  return (
    <>
      {Object.entries(PALETTES).map(([k, [a, b, c]]) => (
        <linearGradient key={k} id={`fr-p-${k}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={a} />
          <stop offset=".55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      ))}
      <linearGradient id="fr-p-leafh" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#223a2c" />
        <stop offset=".6" stopColor="#436350" />
        <stop offset="1" stopColor="#6f9378" />
      </linearGradient>
      <radialGradient id="fr-shade" cx=".5" cy=".5" r=".5">
        <stop offset=".55" stopColor="rgba(30,0,10,0)" />
        <stop offset="1" stopColor="rgba(30,0,10,.34)" />
      </radialGradient>
      <linearGradient id="fr-gold-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
        <stop offset="0" stopColor="#f0dc9b" />
        <stop offset=".5" stopColor="#b8924a" />
        <stop offset="1" stopColor="#e6cd85" />
      </linearGradient>
      <linearGradient id="fr-gold-fill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e6ac" />
        <stop offset=".5" stopColor="#c19c52" />
        <stop offset="1" stopColor="#8e6a2b" />
      </linearGradient>
      <radialGradient id="fr-wax" cx=".35" cy=".3" r=".85">
        <stop offset="0" stopColor="#c23a52" />
        <stop offset=".55" stopColor="#7d1429" />
        <stop offset="1" stopColor="#4a0a18" />
      </radialGradient>
    </>
  );
}

// Dipasang SEKALI per halaman. Ukuran 0 (bukan display:none) supaya gradien tetap terbaca browser.
export function FloralDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <Gradients />
        <Bloom id="fr-rose-b" rings={roseRings} color="burg" center={roseCenter} />
        <Bloom id="fr-rose-w" rings={roseRings} color="wine" center={roseCenter} />
        <Bloom id="fr-rose-d" rings={roseRings} color="dusty" center={roseCenter} />
        <Bloom id="fr-rose-p" rings={roseRings} color="blush" center={roseCenter} />
        <Bloom id="fr-peony-p" rings={peonyRings} color="blush" shape="ruff" center={peonyCenter} />
        <Bloom id="fr-peony-d" rings={peonyRings} color="dusty" shape="ruff" center={peonyCenter} />
        <Bloom id="fr-ran-i" rings={ranRings} color="ivory" center={ranCenter} />
        <Bloom id="fr-ran-c" rings={ranRings} color="peach" center={ranCenter} />
        <Bloom id="fr-ran-g" rings={ranRings} color="champ" center={ranCenter} />
        <Hydrangea id="fr-hyd" />
        <Breath id="fr-bb" />
        <Eucalyptus id="fr-euc" />
        <LeafShape id="fr-leaf" />
        <GoldCorner id="fr-corner" />
      </defs>
    </svg>
  );
}

const U = ({ h, x, y, r = 0, s = 1, flip }) => (
  <use href={`#fr-${h}`} transform={`translate(${x},${y}) rotate(${r}) scale(${flip ? -s : s},${s})`} />
);

// ---------------- komposisi ----------------
// Rangkaian horizontal (atas/bawah bingkai foto). Pangkal bunga ada di sisi bawah (y=150).
export function FloralSpray({ className = "", flip = false }) {
  return (
    <svg className={`fr-art ${className}`} viewBox="0 0 360 160" aria-hidden="true" focusable="false" style={flip ? { transform: "scaleY(-1)" } : undefined}>
      <U h="euc" x="-14" y="128" r="-14" s="1.35" />
      <U h="euc" x="374" y="128" r="14" s="1.35" flip />
      <U h="leaf" x="40" y="118" r="-150" s="1.1" />
      <U h="leaf" x="320" y="118" r="-30" s="1.1" />
      <U h="leaf" x="92" y="96" r="-120" s="1" />
      <U h="leaf" x="268" y="96" r="-60" s="1" />
      <U h="leaf" x="140" y="70" r="-100" s=".9" />
      <U h="leaf" x="220" y="70" r="-80" s=".9" />
      <U h="hyd" x="150" y="84" s=".9" />
      <U h="peony-p" x="206" y="86" r="12" s=".95" />
      <U h="ran-g" x="54" y="124" r="10" s=".55" />
      <U h="ran-i" x="306" y="124" r="-8" s=".58" />
      <U h="rose-b" x="100" y="110" r="20" s=".82" />
      <U h="rose-w" x="262" y="108" r="-14" s=".8" />
      <U h="peony-d" x="180" y="108" r="6" s="1.12" />
      <U h="rose-d" x="130" y="134" r="40" s=".5" />
      <U h="rose-p" x="232" y="134" r="-30" s=".52" />
      <U h="ran-c" x="78" y="132" r="0" s=".4" />
      <U h="ran-i" x="284" y="134" r="0" s=".4" />
      <U h="bb" x="30" y="132" r="-34" s="1.1" />
      <U h="bb" x="330" y="132" r="34" s="1.1" />
      <U h="bb" x="160" y="52" r="-10" s=".9" />
      <U h="bb" x="214" y="56" r="14" s=".9" />
      <U h="bb" x="116" y="74" r="-40" s=".8" />
      <U h="bb" x="246" y="74" r="38" s=".8" />
    </svg>
  );
}

// Rangkaian sudut (kiri atas) 220x220 -> dipantulkan lewat CSS untuk sudut lain.
export function FloralCorner({ className = "" }) {
  return (
    <svg className={`fr-art ${className}`} viewBox="0 0 220 220" aria-hidden="true" focusable="false">
      <U h="euc" x="6" y="150" r="-62" s="1.25" />
      <U h="euc" x="30" y="10" r="24" s="1.15" />
      <U h="leaf" x="80" y="60" r="40" s="1.05" />
      <U h="leaf" x="52" y="98" r="70" s="1" />
      <U h="leaf" x="110" y="40" r="14" s=".9" />
      <U h="hyd" x="64" y="62" s=".78" />
      <U h="peony-d" x="104" y="92" r="14" s=".9" />
      <U h="rose-b" x="40" y="116" r="-10" s=".66" />
      <U h="rose-p" x="130" y="42" r="20" s=".6" />
      <U h="ran-i" x="84" y="134" s=".42" />
      <U h="ran-g" x="150" y="86" s=".4" />
      <U h="bb" x="20" y="178" r="-20" s="1" />
      <U h="bb" x="176" y="30" r="68" s=".95" />
      <U h="bb" x="120" y="124" r="40" s=".7" />
    </svg>
  );
}

// Garis bunga tipis sebagai pemisah antar bagian.
export function FloralGarland({ className = "" }) {
  return (
    <svg className={`fr-art ${className}`} viewBox="0 0 360 64" aria-hidden="true" focusable="false">
      <path d="M10,34 C70,26 120,40 180,34 C240,28 290,40 350,32" stroke="url(#fr-gold-line)" strokeWidth="1" fill="none" />
      <U h="leaf" x="150" y="36" r="-170" s=".8" />
      <U h="leaf" x="210" y="36" r="-10" s=".8" />
      <U h="leaf" x="110" y="34" r="-165" s=".6" />
      <U h="leaf" x="250" y="34" r="-15" s=".6" />
      <U h="rose-b" x="180" y="32" s=".42" />
      <U h="ran-i" x="136" y="34" s=".24" />
      <U h="ran-g" x="224" y="34" s=".24" />
      <U h="peony-d" x="100" y="34" s=".22" />
      <U h="rose-p" x="260" y="34" s=".22" />
      <U h="bb" x="70" y="38" r="-60" s=".5" />
      <U h="bb" x="290" y="38" r="60" s=".5" />
    </svg>
  );
}

// Rangkaian penutup (bawah halaman).
export function FloralBouquet({ className = "" }) {
  return (
    <svg className={`fr-art ${className}`} viewBox="0 0 360 200" aria-hidden="true" focusable="false">
      <U h="euc" x="-6" y="150" r="-8" s="1.4" />
      <U h="euc" x="366" y="150" r="8" s="1.4" flip />
      <U h="euc" x="60" y="190" r="-46" s="1.1" />
      <U h="euc" x="300" y="190" r="46" s="1.1" flip />
      <U h="leaf" x="150" y="150" r="-130" s="1.2" />
      <U h="leaf" x="210" y="150" r="-50" s="1.2" />
      <U h="leaf" x="120" y="120" r="-150" s="1" />
      <U h="leaf" x="240" y="120" r="-30" s="1" />
      <U h="hyd" x="110" y="130" s="1" />
      <U h="hyd" x="250" y="130" s="1" />
      <U h="peony-p" x="180" y="112" r="6" s="1.18" />
      <U h="rose-b" x="132" y="170" r="30" s=".8" />
      <U h="rose-w" x="228" y="170" r="-30" s=".8" />
      <U h="ran-i" x="60" y="150" s=".6" />
      <U h="ran-c" x="300" y="150" s=".6" />
      <U h="rose-d" x="180" y="176" r="10" s=".66" />
      <U h="ran-g" x="82" y="184" s=".4" />
      <U h="ran-i" x="278" y="184" s=".4" />
      <U h="bb" x="40" y="170" r="-30" s="1.2" />
      <U h="bb" x="320" y="170" r="30" s="1.2" />
      <U h="bb" x="180" y="64" r="0" s="1" />
      <U h="bb" x="100" y="80" r="-30" s=".9" />
      <U h="bb" x="260" y="80" r="30" s=".9" />
    </svg>
  );
}

// Ornamen sudut emas berdiri sendiri (kiri atas; pantulkan via CSS).
export function GoldCornerArt({ className = "" }) {
  return (
    <svg className={`fr-gold ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <use href="#fr-corner" />
    </svg>
  );
}

// Segel lilin berbentuk hati dengan cincin emas.
export function WaxSeal({ className = "" }) {
  const scallops = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return <circle key={i} cx={f(50 + Math.cos(a) * 41)} cy={f(50 + Math.sin(a) * 41)} r="7.2" fill="url(#fr-wax)" />;
  });
  return (
    <svg className={`fr-seal ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="52" r="46" fill="rgba(0,0,0,.28)" />
      {scallops}
      <circle cx="50" cy="50" r="38" fill="url(#fr-wax)" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="url(#fr-gold-fill)" strokeWidth="2.2" />
      <circle cx="50" cy="50" r="27.5" fill="none" stroke="rgba(246,230,172,.5)" strokeWidth=".6" strokeDasharray="1.2 2.2" />
      <path d="M50,70 C30,55 28,42 35,36 C41,31 48,34 50,40 C52,34 59,31 65,36 C72,42 70,55 50,70Z" fill="url(#fr-gold-fill)" stroke="#6b4a18" strokeWidth=".8" />
      <path d="M40,40 C42,37 46,37 48,40" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="38" cy="34" rx="14" ry="7" fill="rgba(255,255,255,.14)" transform="rotate(-30 38 34)" />
    </svg>
  );
}
