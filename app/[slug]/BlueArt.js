// Seni SVG untuk tema Blue Serenity (Elegant Coastal Wedding): hydrangea biru, bunga putih, daun, mutiara,
// gelombang bergerak, ornamen silver. Digambar sekali di <BlueDefs /> lalu dipakai ulang lewat <use>.
// Semua deterministik (tanpa Math.random) sehingga aman untuk SSR / hydration.

const f = (n) => Math.round(n * 10) / 10;

const PAL = {
  b1: ["#2f548c", "#6f96c9", "#c6d9f0"],
  b2: ["#4b72ab", "#93b2dc", "#e0ebf9"],
  b3: ["#7e9bc4", "#b7cde8", "#f1f6fc"],
  b4: ["#27466f", "#557fb3", "#a9c4e6"],
  wh: ["#c4ccd6", "#f1f4f8", "#ffffff"],
  wh2: ["#d8cfc0", "#f6f0e6", "#fffdf8"],
  leaf: ["#2b4a52", "#4d7a80", "#8db3b3"],
};

function Gradients() {
  return (
    <>
      {Object.entries(PAL).map(([k, [a, b, c]]) => (
        <linearGradient key={k} id={`bs-p-${k}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={a} />
          <stop offset=".55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      ))}
      <linearGradient id="bs-leafh" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#24424a" />
        <stop offset=".6" stopColor="#4d7a80" />
        <stop offset="1" stopColor="#86adad" />
      </linearGradient>
      <radialGradient id="bs-shade" cx=".5" cy=".5" r=".5">
        <stop offset=".55" stopColor="rgba(10,25,50,0)" />
        <stop offset="1" stopColor="rgba(10,25,50,.28)" />
      </radialGradient>
      <linearGradient id="bs-silver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8b95a1" />
        <stop offset=".3" stopColor="#eef2f6" />
        <stop offset=".55" stopColor="#a9b3bf" />
        <stop offset=".78" stopColor="#f7f9fb" />
        <stop offset="1" stopColor="#8a949f" />
      </linearGradient>
      <radialGradient id="bs-pearl" cx=".35" cy=".3" r=".8">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".55" stopColor="#e9edf2" />
        <stop offset="1" stopColor="#aab4c0" />
      </radialGradient>
    </>
  );
}

function roundPetal(L, W) {
  return `M0,0 C${f(-W)},${f(-L * 0.2)} ${f(-W * 1.05)},${f(-L * 0.86)} ${f(-W * 0.36)},${f(-L * 0.985)} Q0,${f(-L * 1.05)} ${f(W * 0.36)},${f(-L * 0.985)} C${f(W * 1.05)},${f(-L * 0.86)} ${f(W)},${f(-L * 0.2)} 0,0Z`;
}

// bunga putih berlapis (peoni/mawar putih)
function WhiteBloom({ id, c }) {
  const rings = [
    { n: 8, L: 44, W: 24, r0: 3, off: 0 },
    { n: 7, L: 36, W: 21, r0: 3, off: 20 },
    { n: 6, L: 28, W: 17, r0: 2, off: 10 },
    { n: 5, L: 20, W: 13, r0: 1.5, off: 36 },
    { n: 4, L: 13, W: 9, r0: 1, off: 8 },
  ];
  const out = [];
  rings.forEach((r, k) => {
    if (k > 0) out.push(<circle key={`s${k}`} r={f(r.L * 1.05 + r.r0)} fill="url(#bs-shade)" />);
    const d = roundPetal(r.L, r.W);
    for (let i = 0; i < r.n; i++) {
      out.push(
        <g key={`${k}-${i}`} transform={`rotate(${f((360 / r.n) * i + r.off)}) translate(0,${-r.r0})`}>
          <path d={d} fill={`url(#bs-p-${c})`} stroke="rgba(120,140,170,.25)" strokeWidth=".5" />
          <path d={`M0,${f(-r.L * 0.12)} Q${f(r.L * 0.02)},${f(-r.L * 0.5)} 0,${f(-r.L * 0.74)}`} fill="none" stroke="rgba(80,100,130,.18)" strokeWidth=".7" strokeLinecap="round" />
        </g>
      );
    }
  });
  return (
    <g id={id}>
      <ellipse cx="2" cy="4" rx="46" ry="42" fill="rgba(10,25,50,.12)" />
      {out}
      <circle r="4" fill="rgba(60,80,110,.22)" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={f(Math.cos(a) * 3)} cy={f(Math.sin(a) * 3)} r=".8" fill="#e9d9a8" />;
      })}
    </g>
  );
}

// hydrangea biru: kubah floret 4 kelopak
function Hydrangea({ id, keys }) {
  const els = [];
  const N = 36;
  for (let i = 0; i < N; i++) {
    const rr = Math.sqrt((i + 0.5) / N) * 40;
    const a = i * 2.39996;
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr * 0.92;
    const c = keys[i % keys.length];
    const r = 7.4 - (rr / 40) * 1.6;
    els.push(
      <g key={i} transform={`translate(${f(x)},${f(y)}) rotate(${(i * 37) % 90})`}>
        {[0, 90, 180, 270].map((q) => (
          <ellipse key={q} cy={f(-r * 0.62)} rx={f(r * 0.62)} ry={f(r * 0.78)} fill={`url(#bs-p-${c})`} stroke="rgba(255,255,255,.35)" strokeWidth=".35" transform={`rotate(${q})`} />
        ))}
        <circle r={f(r * 0.2)} fill="#f4efd6" />
      </g>
    );
  }
  return (
    <g id={id}>
      <ellipse cx="2" cy="4" rx="46" ry="42" fill="rgba(10,25,50,.12)" />
      {els}
    </g>
  );
}

function Leaf({ id }) {
  return (
    <g id={id}>
      <path d="M0,0 C8,-9 24,-9 34,0 C24,9 8,9 0,0Z" fill="url(#bs-leafh)" stroke="rgba(255,255,255,.18)" strokeWidth=".4" />
      <path d="M2,0 L31,0" stroke="rgba(255,255,255,.3)" strokeWidth=".6" />
    </g>
  );
}

// untaian mutiara melengkung
function PearlStrand({ id }) {
  const dots = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    dots.push(<circle key={i} cx={f(t * 110)} cy={f(Math.sin(t * Math.PI) * 14)} r={f(2.4 + Math.sin(t * Math.PI) * 1.2)} fill="url(#bs-pearl)" stroke="rgba(120,135,155,.5)" strokeWidth=".3" />);
  }
  return <g id={id}>{dots}</g>;
}

export function BlueDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <Gradients />
        <Hydrangea id="bs-hyd1" keys={["b1", "b2", "b3"]} />
        <Hydrangea id="bs-hyd2" keys={["b4", "b1", "b2"]} />
        <Hydrangea id="bs-hyd3" keys={["b3", "wh", "b2"]} />
        <WhiteBloom id="bs-wh1" c="wh" />
        <WhiteBloom id="bs-wh2" c="wh2" />
        <Leaf id="bs-leaf" />
        <PearlStrand id="bs-pearls" />
      </defs>
    </svg>
  );
}

const U = ({ h, x, y, r = 0, s = 1, flip }) => (
  <use href={`#bs-${h}`} transform={`translate(${x},${y}) rotate(${r}) scale(${flip ? -s : s},${s})`} />
);

// Rangkaian sudut (kiri atas), 220x220; pantulkan lewat CSS.
export function BlueCluster({ className = "" }) {
  return (
    <svg className={`bs-art ${className}`} viewBox="0 0 220 220" aria-hidden="true" focusable="false">
      <U h="leaf" x="10" y="150" r="-60" s="1.3" />
      <U h="leaf" x="36" y="14" r="22" s="1.2" />
      <U h="leaf" x="90" y="70" r="48" s="1.1" />
      <U h="leaf" x="60" y="110" r="76" s="1" />
      <U h="leaf" x="118" y="42" r="12" s=".95" />
      <U h="hyd1" x="66" y="64" s=".88" />
      <U h="hyd2" x="112" y="104" r="20" s=".74" />
      <U h="wh1" x="40" y="116" r="-10" s=".62" />
      <U h="wh2" x="136" y="44" r="14" s=".56" />
      <U h="hyd3" x="22" y="40" s=".48" />
      <U h="pearls" x="16" y="196" r="-70" s="1.1" />
      <U h="pearls" x="150" y="12" r="12" s=".9" />
    </svg>
  );
}

// Rangkaian di sisi bingkai cover (bawah-kiri bingkai); dipakai dua kali (kiri/kanan).
export function BlueSide({ className = "" }) {
  return (
    <svg className={`bs-art ${className}`} viewBox="0 0 180 170" aria-hidden="true" focusable="false">
      <U h="leaf" x="10" y="120" r="-40" s="1.2" />
      <U h="leaf" x="40" y="150" r="-110" s="1.1" />
      <U h="leaf" x="60" y="40" r="-70" s="1" />
      <U h="hyd1" x="70" y="94" s=".82" />
      <U h="wh1" x="108" y="62" r="14" s=".6" />
      <U h="hyd2" x="40" y="60" s=".52" />
      <U h="wh2" x="112" y="124" r="-12" s=".48" />
      <U h="pearls" x="14" y="150" r="-24" s="1" />
    </svg>
  );
}

// Rangkaian lebar untuk penutup.
export function BlueSpray({ className = "" }) {
  return (
    <svg className={`bs-art ${className}`} viewBox="0 0 360 170" aria-hidden="true" focusable="false">
      <U h="leaf" x="-6" y="130" r="-14" s="1.4" />
      <U h="leaf" x="366" y="130" r="-166" s="1.4" />
      <U h="leaf" x="130" y="110" r="-130" s="1.1" />
      <U h="leaf" x="230" y="110" r="-50" s="1.1" />
      <U h="hyd1" x="96" y="100" s="1" />
      <U h="hyd2" x="264" y="100" s="1" />
      <U h="hyd3" x="180" y="90" s=".9" />
      <U h="wh1" x="180" y="124" s=".8" />
      <U h="wh2" x="136" y="130" s=".52" />
      <U h="wh2" x="224" y="130" s=".52" />
      <U h="hyd2" x="44" y="130" s=".5" />
      <U h="hyd1" x="316" y="130" s=".5" />
      <U h="pearls" x="60" y="150" r="-8" s="1.2" />
      <U h="pearls" x="190" y="150" r="8" s="1.2" />
    </svg>
  );
}

// ---------- gelombang ----------
function wavePath(h, amp, phase) {
  // dua periode identik (lebar 2400) agar animasi translateX(-50%) mulus tanpa sambungan
  let d = `M0,${h}`;
  for (let tile = 0; tile < 2; tile++) {
    const x0 = tile * 1200;
    for (let k = 0; k < 4; k++) {
      const x = x0 + k * 300;
      const up = k % 2 ? 1 : -1;
      const y1 = f(h * 0.5 + up * amp + phase);
      d += ` C${x + 100},${y1} ${x + 200},${f(h * 0.5 - up * amp + phase)} ${x + 300},${f(h * 0.5)}`;
    }
  }
  return `${d} V${h * 2} H0 Z`;
}

// Tiga lapis gelombang bergerak. `tone`: "light" (warna pearl) atau "dark" (biru laut).
export function Waves({ className = "", tone = "light" }) {
  const fills = tone === "dark" ? ["rgba(111,150,201,.35)", "rgba(79,120,178,.5)", "rgba(36,68,118,.9)"] : ["rgba(120,160,208,.45)", "rgba(190,210,235,.75)", "#f7f9fb"];
  return (
    <div className={`bs-waves ${className}`} aria-hidden="true">
      {fills.map((c, i) => (
        <svg key={i} className={`bs-wave w${i + 1}`} viewBox="0 0 2400 120" preserveAspectRatio="none" focusable="false">
          <path d={wavePath(60, 14 + i * 4, i * 6)} fill={c} />
        </svg>
      ))}
    </div>
  );
}

// ---------- ornamen silver ----------
// Bingkai arch silver (garis ganda + mutiara + gulungan ombak di dasar).
export function ArchOrn({ className = "" }) {
  return (
    <svg className={`bs-arch-orn ${className}`} viewBox="0 0 200 270" aria-hidden="true" focusable="false" fill="none" stroke="url(#bs-silver)" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8,262 V104 A92,92 0 0 1 192,104 V262" strokeWidth="2" />
      <path d="M15,262 V104 A85,85 0 0 1 185,104 V262" strokeWidth=".8" />
      <circle cx="100" cy="8" r="5" fill="url(#bs-pearl)" stroke="rgba(130,145,165,.6)" strokeWidth=".6" />
      <path d="M100,16 C88,26 70,24 62,14 M100,16 C112,26 130,24 138,14" strokeWidth="1.2" />
      <path d="M2,262 C20,246 36,278 54,262 S88,246 106,262 S140,278 158,262 S184,246 198,262" strokeWidth="1.4" />
      <path d="M6,270 C26,254 42,284 62,270 S98,254 118,270 S152,284 172,270 S190,258 196,270" strokeWidth=".8" />
      <circle cx="8" cy="176" r="2.4" fill="url(#bs-pearl)" stroke="rgba(130,145,165,.6)" strokeWidth=".5" />
      <circle cx="192" cy="176" r="2.4" fill="url(#bs-pearl)" stroke="rgba(130,145,165,.6)" strokeWidth=".5" />
    </svg>
  );
}

// Garis dekoratif mengalir seperti ombak, dengan mutiara di tengah.
export function WaveLine({ className = "" }) {
  return (
    <svg className={`bs-waveline ${className}`} viewBox="0 0 260 24" aria-hidden="true" focusable="false" fill="none" stroke="url(#bs-silver)" strokeLinecap="round">
      <path d="M2,12 C22,2 38,22 58,12 S94,2 114,12" strokeWidth="1.2" />
      <path d="M146,12 C166,2 182,22 202,12 S238,2 258,12" strokeWidth="1.2" />
      <path d="M2,16 C22,6 38,26 58,16 S94,6 114,16" strokeWidth=".6" />
      <path d="M146,16 C166,6 182,26 202,16 S238,6 258,16" strokeWidth=".6" />
      <circle cx="130" cy="12" r="5.5" fill="url(#bs-pearl)" stroke="rgba(130,145,165,.7)" strokeWidth=".6" />
      <circle cx="118" cy="12" r="1.8" fill="url(#bs-pearl)" />
      <circle cx="142" cy="12" r="1.8" fill="url(#bs-pearl)" />
    </svg>
  );
}

// Monogram: cincin silver ganda + ombak kecil + inisial.
export function BlueMono({ a = "", b = "", className = "" }) {
  return (
    <svg className={`bs-mono ${className}`} viewBox="0 0 120 120" role="img" aria-label={`Monogram ${a} dan ${b}`} fill="none" stroke="url(#bs-silver)" strokeLinecap="round">
      <circle cx="60" cy="60" r="52" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="47" strokeWidth=".6" />
      <path d="M30,84 C40,76 48,92 60,84 S80,76 90,84" strokeWidth="1.2" />
      <circle cx="60" cy="9" r="3.4" fill="url(#bs-pearl)" stroke="rgba(130,145,165,.7)" strokeWidth=".5" />
      <text x="40" y="68" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontStyle="italic" fontSize="30" fill="url(#bs-silver)" stroke="none">{a}</text>
      <text x="60" y="62" textAnchor="middle" fontFamily="Pinyon Script, Georgia, serif" fontSize="15" fill="url(#bs-silver)" stroke="none">&amp;</text>
      <text x="80" y="68" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontStyle="italic" fontSize="30" fill="url(#bs-silver)" stroke="none">{b}</text>
    </svg>
  );
}
