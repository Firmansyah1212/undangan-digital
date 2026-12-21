// Ornamen line-art klasik Eropa untuk tema White Classic. Semua berupa SVG ringan (garis emas champagne,
// warna lewat `currentColor` / gradien), deterministik sehingga aman untuk SSR dan hydration.

const f = (n) => Math.round(n * 10) / 10;
const LEAF = (s = 1) => `M0,0 C${f(6 * s)},${f(-5 * s)} ${f(14 * s)},${f(-5 * s)} ${f(20 * s)},0 C${f(14 * s)},${f(5 * s)} ${f(6 * s)},${f(5 * s)} 0,0Z`;

export function ClassicDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8823c" />
          <stop offset=".35" stopColor="#e6cf93" />
          <stop offset=".65" stopColor="#b8924a" />
          <stop offset="1" stopColor="#d9bf80" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Ornamen sudut kiri atas (Victorian). Pantulkan lewat CSS untuk sudut lain.
export function CornerOrn({ className = "" }) {
  return (
    <svg className={`wc-corner ${className}`} viewBox="0 0 120 120" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2,118 V2 H118" strokeWidth="1.4" />
      <path d="M8,118 V8 H118" strokeWidth=".6" />
      <path d="M20,20 C20,46 36,54 52,47 C63,42 62,29 51,28 C43,27 39,35 46,39" strokeWidth="1" />
      <path d="M20,20 C46,20 54,36 47,52 C42,63 29,62 28,51 C27,43 35,39 39,46" strokeWidth="1" />
      <circle cx="20" cy="20" r="2.4" fill="currentColor" stroke="none" />
      <path d="M60,8 C64,16 72,18 80,15 C76,7 68,5 60,8Z" strokeWidth=".8" />
      <path d="M8,60 C16,64 18,72 15,80 C7,76 5,68 8,60Z" strokeWidth=".8" />
      <path d="M88,8 C92,13 98,14 104,12" strokeWidth=".8" />
      <path d="M8,88 C13,92 14,98 12,104" strokeWidth=".8" />
      <path d="M56,56 l5,-5 l5,5 l-5,5z" strokeWidth=".9" />
      <circle cx="30" cy="70" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="70" cy="30" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Ranting floral line-art simetris (pemisah / hiasan judul).
export function Sprig({ className = "" }) {
  const side = (
    <g>
      <path d="M118,30 C146,22 180,22 214,30" strokeWidth=".9" />
      {[0, 1, 2, 3].map((i) => {
        const x = 134 + i * 20;
        const y = 25.6 + (i % 2 ? 0.8 : 0) - i * 0.2;
        return (
          <g key={i}>
            <path d={LEAF(1)} transform={`translate(${x},${f(y)}) rotate(${-38 - i * 4}) scale(${f(1.05 - i * 0.1)})`} strokeWidth=".8" />
            <path d={LEAF(0.8)} transform={`translate(${x + 6},${f(y + 1)}) rotate(${40 + i * 4}) scale(${f(1 - i * 0.1)})`} strokeWidth=".8" />
          </g>
        );
      })}
      <circle cx="218" cy="30.5" r="2.6" strokeWidth=".9" />
      <circle cx="218" cy="30.5" r=".8" fill="currentColor" stroke="none" />
    </g>
  );
  return (
    <svg className={`wc-sprig ${className}`} viewBox="0 0 236 60" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {side}
      <g transform="translate(236,0) scale(-1,1)">{side}</g>
      <path d="M118,22 l6,8 l-6,8 l-6,-8z" strokeWidth="1" fill="#fffdf8" />
      <circle cx="118" cy="30" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Garis dekoratif tipis dengan berlian di tengah.
export function Rule({ className = "" }) {
  return (
    <svg className={`wc-rule ${className}`} viewBox="0 0 240 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M2,7 H100" strokeWidth=".8" />
      <path d="M140,7 H238" strokeWidth=".8" />
      <path d="M120,1 l6,6 l-6,6 l-6,-6z" strokeWidth=".9" />
      <circle cx="106" cy="7" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="134" cy="7" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Ornamen bingkai oval: dua garis elips + daun line-art yang mengitari + fleuron atas/bawah.
export function OvalOrn({ className = "" }) {
  const cx = 150, cy = 190, rx = 136, ry = 176;
  const leaves = [];
  for (let k = 0; k < 20; k++) {
    if (k === 0 || k === 10) continue; // atas/bawah diisi fleuron
    const t = (k / 20) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(t) * (rx + 6);
    const y = cy + Math.sin(t) * (ry + 6);
    const tang = (Math.atan2(Math.cos(t) * ry, -Math.sin(t) * rx) * 180) / Math.PI; // arah garis singgung
    leaves.push(
      <g key={k} transform={`translate(${f(x)},${f(y)}) rotate(${f(tang)})`}>
        <path d={LEAF(0.9)} transform="rotate(-32)" strokeWidth=".8" />
        <path d={LEAF(0.7)} transform="rotate(34)" strokeWidth=".8" />
      </g>
    );
  }
  const fleuron = (
    <g>
      <path d="M0,0 l7,-9 l7,9 l-7,9z" strokeWidth="1" fill="#fffdf8" />
      <path d="M-4,0 C-14,-10 -28,-8 -34,0 C-26,6 -12,6 -4,0Z" strokeWidth=".9" />
      <path d="M18,0 C28,-10 42,-8 48,0 C40,6 26,6 18,0Z" strokeWidth=".9" />
      <circle cx="7" cy="0" r="1.3" fill="currentColor" stroke="none" />
    </g>
  );
  return (
    <svg className={`wc-oval-orn ${className}`} viewBox="0 0 300 380" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} strokeWidth="1.3" />
      <ellipse cx={cx} cy={cy} rx={rx - 7} ry={ry - 7} strokeWidth=".6" />
      {leaves}
      <g transform={`translate(${cx - 7},${cy - ry - 6})`}>{fleuron}</g>
      <g transform={`translate(${cx + 7},${cy + ry + 6}) scale(-1,-1)`}>{fleuron}</g>
    </svg>
  );
}

// Monogram: cincin ganda + ranting laurel + inisial mempelai.
export function Monogram({ a = "", b = "", className = "" }) {
  const leaves = [];
  for (let side = 0; side < 2; side++) {
    for (let k = 0; k < 7; k++) {
      const ang = 118 + k * 15; // derajat, mulai bawah-kiri naik ke atas-kiri
      const t = ((side ? 180 - ang : ang) * Math.PI) / 180;
      const R = 54;
      const x = 60 + Math.cos(t) * R;
      const y = 60 + Math.sin(t) * R;
      const rot = (side ? -1 : 1) * (ang + 90) + (side ? 180 : 0);
      leaves.push(
        <g key={`${side}-${k}`} transform={`translate(${f(x)},${f(y)}) rotate(${f(rot)})`}>
          <path d={LEAF(0.55)} transform="rotate(-40)" strokeWidth=".7" />
          <path d={LEAF(0.45)} transform="rotate(40)" strokeWidth=".7" />
        </g>
      );
    }
  }
  return (
    <svg className={`wc-mono ${className}`} viewBox="0 0 120 120" role="img" aria-label={`Monogram ${a} dan ${b}`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="60" r="46" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="42" strokeWidth=".5" />
      {leaves}
      <text x="43" y="68" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="30" fill="url(#wc-gold)" stroke="none">{a}</text>
      <text x="60" y="66" textAnchor="middle" fontFamily="Great Vibes, Georgia, serif" fontSize="16" fill="currentColor" stroke="none">&amp;</text>
      <text x="77" y="68" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="30" fill="url(#wc-gold)" stroke="none">{b}</text>
    </svg>
  );
}
