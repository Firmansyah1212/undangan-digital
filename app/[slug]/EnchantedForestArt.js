// Ornamen orisinal tema Enchanted Forest (Mystic Evergreen Wedding): hutan pinus berkabut, jalan bercahaya,
// karangan daun eukaliptus, pakis, beri tembaga, dan mawar krem. Seluruhnya SVG buatan sendiri.
// <EfDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#ef-...">.

const rot = (n, step, off = 0) => Array.from({ length: n }, (_, i) => off + i * step);

export function EfDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ef-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9c9a6" /><stop offset="1" stopColor="#5f8f72" /></linearGradient>
        <linearGradient id="ef-lg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f8266" /><stop offset="1" stopColor="#1f4b3c" /></linearGradient>
        <linearGradient id="ef-lg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bdd6b0" /><stop offset="1" stopColor="#7ea887" /></linearGradient>
        <radialGradient id="ef-rosef" cx="42%" cy="40%" r="66%"><stop offset="0" stopColor="#fffaf0" /><stop offset=".6" stopColor="#efe3c8" /><stop offset="1" stopColor="#cdb98e" /></radialGradient>
        <radialGradient id="ef-bery" cx="36%" cy="34%" r="70%"><stop offset="0" stopColor="#e0825a" /><stop offset=".6" stopColor="#b4502f" /><stop offset="1" stopColor="#7d2f1a" /></radialGradient>
        <linearGradient id="ef-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd9a2" /><stop offset=".45" stopColor="#c8ab6a" /><stop offset=".75" stopColor="#e6d094" /><stop offset="1" stopColor="#9c8043" /></linearGradient>
        <radialGradient id="ef-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#f6fbe6" stopOpacity="1" /><stop offset=".45" stopColor="#dfeccc" stopOpacity=".55" /><stop offset="1" stopColor="#dfeccc" stopOpacity="0" /></radialGradient>
        <linearGradient id="ef-path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f9e0" stopOpacity=".95" /><stop offset=".6" stopColor="#bcd6b4" stopOpacity=".55" /><stop offset="1" stopColor="#0f3029" stopOpacity="0" /></linearGradient>
        <linearGradient id="ef-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe0c8" stopOpacity="0" /><stop offset="1" stopColor="#cfe0c8" stopOpacity=".42" /></linearGradient>
        <linearGradient id="ef-boxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6a55" /><stop offset="1" stopColor="#12372f" /></linearGradient>

        <symbol id="ef-lr" viewBox="0 -13 30 26"><path d="M0 0C3 -13 25 -14 30 0C25 14 3 13 0 0z" fill="url(#ef-lg)" stroke="#7da58a" strokeWidth=".5" /><path d="M1 0H27" stroke="#e3efd8" strokeWidth=".7" opacity=".8" /></symbol>
        <symbol id="ef-lr2" viewBox="0 -13 30 26"><path d="M0 0C3 -13 25 -14 30 0C25 14 3 13 0 0z" fill="url(#ef-lg3)" stroke="#8fb398" strokeWidth=".5" /><path d="M1 0H27" stroke="#f1f8e8" strokeWidth=".7" opacity=".8" /></symbol>
        <symbol id="ef-lo" viewBox="0 -9 40 18"><path d="M0 0C9 -10 29 -10 40 0C29 10 9 10 0 0z" fill="url(#ef-lg2)" stroke="#6d9a80" strokeWidth=".5" /><path d="M1 0H36" stroke="#9cc3a8" strokeWidth=".6" opacity=".7" /></symbol>

        <symbol id="ef-fern" viewBox="0 -22 64 44">
          <path d="M0 0C20 -1 44 -2 62 -2" stroke="#4f8266" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <g stroke="#5f9477" strokeWidth="2.6" strokeLinecap="round" fill="none">
            {rot(10, 5.6, 4).map((x, i) => { const L = 20 - i * 1.6; return <g key={x}><path d={`M${x} ${-i * 0.2}Q${x + 5} ${-L * 0.6} ${x + 9} ${-L}`} /><path d={`M${x} ${-i * 0.2}Q${x + 5} ${L * 0.6} ${x + 9} ${L}`} /></g>; })}
          </g>
        </symbol>

        <symbol id="ef-berry" viewBox="0 -16 44 32">
          <path d="M0 0C12 -3 26 -8 40 -12" stroke="#7a4a2b" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M16 -4C20 4 26 6 30 4M26 -8C30 -2 36 0 40 -2" stroke="#7a4a2b" strokeWidth=".9" fill="none" strokeLinecap="round" />
          {[[12, -3], [18, -5.6], [24, -7.6], [31, -9.6], [38, -12], [21, 1.4], [28, 4.2], [34, -2], [40, -4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.7 - (i % 3) * 0.3} fill="url(#ef-bery)" />)}
        </symbol>

        <symbol id="ef-flw" viewBox="-12 -12 24 24">
          {rot(5, 72).map((r) => <ellipse key={r} transform={`rotate(${r})`} cx="0" cy="-6.4" rx="3.8" ry="6" fill="#fbf6e8" stroke="#d9cdb0" strokeWidth=".4" />)}
          <circle r="2.4" fill="#e8c86a" /><circle r=".9" fill="#a8822a" />
        </symbol>

        <symbol id="ef-rose" viewBox="-30 -30 60 60">
          {rot(7, 360 / 7).map((r) => <ellipse key={`a${r}`} transform={`rotate(${r})`} cx="0" cy="-16" rx="11.5" ry="13" fill="url(#ef-rosef)" stroke="#cdb98e" strokeWidth=".6" />)}
          {rot(6, 60, 20).map((r) => <ellipse key={`b${r}`} transform={`rotate(${r})`} cx="0" cy="-10" rx="8.6" ry="9.6" fill="url(#ef-rosef)" stroke="#cdb98e" strokeWidth=".6" />)}
          {rot(5, 72, 8).map((r) => <ellipse key={`c${r}`} transform={`rotate(${r})`} cx="0" cy="-5.4" rx="5.6" ry="6.2" fill="#f7eed6" stroke="#cdb98e" strokeWidth=".5" />)}
          <path d="M-3 0C-3 -4 3 -4 3 0C3 3.2 -2.4 3.4 -2.4 .2" fill="none" stroke="#b9a273" strokeWidth=".8" />
          <path d="M-20 8C-14 18 6 22 18 12" stroke="#fffdf4" strokeWidth="1" fill="none" opacity=".6" strokeLinecap="round" />
        </symbol>

        <symbol id="ef-leaff" viewBox="-8 -8 16 16"><path d="M0 -7C5 -4 6 3 0 7C-6 3 -5 -4 0 -7z" fill="currentColor" /></symbol>
      </defs>
    </svg>
  );
}

// ---------- karangan daun ----------
function bez(t, [p0, p1, p2, p3]) {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI };
}

const P = [[178, 280], [74, 280], [14, 206], [32, 54]];
const LEAF = ["ef-lr", "ef-lo", "ef-lr2", "ef-lo"];

// Satu sisi karangan (kiri). Sisi kanan dicerminkan.
function Half({ dense = true }) {
  const items = [];
  const N = dense ? 17 : 12;
  for (let i = 0; i < N; i++) {
    const t = 0.05 + (i / (N - 1)) * 0.93;
    const { x, y, a } = bez(t, P);
    const size = 30 - t * 8;
    const w = LEAF[i % 4] === "ef-lo" ? 40 : 30;
    const h = LEAF[i % 4] === "ef-lo" ? 18 : 26;
    const k = size / 30;
    items.push(
      <g key={`l${i}`} transform={`translate(${x} ${y}) rotate(${a + (i % 2 ? 58 : -58)}) scale(${k})`}><use href={`#${LEAF[i % 4]}`} x="0" y={-h / 2} width={w} height={h} /></g>,
      <g key={`m${i}`} transform={`translate(${x} ${y}) rotate(${a + (i % 2 ? -34 : 34)}) scale(${k * 0.8})`}><use href={`#${LEAF[(i + 1) % 4]}`} x="0" y={-h / 2} width={w} height={h} /></g>
    );
  }
  const sprigs = [[0.16, -72], [0.34, 62], [0.5, -66], [0.68, 60], [0.86, -58]];
  const berries = sprigs.map(([t, off], i) => { const { x, y, a } = bez(t, P); return <g key={`b${i}`} transform={`translate(${x} ${y}) rotate(${a + off}) scale(1.05)`}><use href="#ef-berry" x="0" y="-16" width="44" height="32" /></g>; });
  const ferns = [[0.1, 74, 1.1], [0.42, -76, 1], [0.76, 70, .9]].map(([t, off, s], i) => { const { x, y, a } = bez(t, P); return <g key={`f${i}`} transform={`translate(${x} ${y}) rotate(${a + off}) scale(${s})`}><use href="#ef-fern" x="0" y="-22" width="64" height="44" /></g>; });
  const flw = [[0.28, 44], [0.62, 46]].map(([t, off], i) => { const { x, y, a } = bez(t, P); const r = (a + off) * Math.PI / 180; return <use key={`w${i}`} href="#ef-flw" x={x + Math.cos(r) * 18 - 10} y={y + Math.sin(r) * 18 - 10} width="20" height="20" />; });
  return (
    <g>
      <path d={`M${P[0]} C${P[1]} ${P[2]} ${P[3]}`} fill="none" stroke="#5a3f2a" strokeWidth="1.8" strokeLinecap="round" />
      {ferns}{items}{berries}{flw}
    </g>
  );
}

export function EfWreath({ className = "" }) {
  return (
    <svg className={`ef-wreath ${className}`} viewBox="0 0 360 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <Half />
      <g transform="translate(360 0) scale(-1 1)"><Half /></g>
      <use href="#ef-flw" x="150" y="238" width="22" height="22" /><use href="#ef-flw" x="214" y="244" width="18" height="18" />
      <g transform="translate(178 266)"><use href="#ef-lo" x="-52" y="-9" width="44" height="18" transform="rotate(-8)" /><use href="#ef-lo" x="8" y="-9" width="44" height="18" transform="rotate(8)" /></g>
      <use href="#ef-rose" x="146" y="238" width="68" height="68" />
    </svg>
  );
}

// Cabang tunggal untuk dekorasi sisi bagian (kiri; kanan dicerminkan lewat CSS).
export function EfBranch({ className = "" }) {
  return (
    <svg className={`ef-branch ${className}`} viewBox="0 0 120 300" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
      <g transform="translate(-4 0)"><Half /></g>
    </svg>
  );
}

// Ranting kecil di sudut bingkai foto.
export function EfSprig({ className = "" }) {
  return (
    <svg className={`ef-sprig ${className}`} viewBox="0 0 70 50" aria-hidden="true" focusable="false">
      <path d="M2 46C20 44 40 34 60 10" stroke="#5a3f2a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {[[10, 44, -30], [18, 42, 28], [26, 38, -36], [34, 33, 24], [42, 27, -44], [50, 20, 20]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r - 38}) scale(.62)`}><use href={i % 2 ? "#ef-lo" : "#ef-lr"} x="0" y="-10" width={i % 2 ? 40 : 30} height="20" /></g>)}
      <g transform="translate(40 34) rotate(-20) scale(.8)"><use href="#ef-berry" x="0" y="-16" width="44" height="32" /></g>
      <use href="#ef-flw" x="4" y="30" width="14" height="14" />
    </svg>
  );
}

// ---------- hutan ----------
function conifer(cx, base, h, w, n = 8) {
  const top = base - h;
  const pts = [[cx, top]];
  for (let i = 1; i <= n; i++) {
    const y = top + (h * i) / n;
    const hw = (w / 2) * Math.pow(i / n, 0.9);
    pts.push([cx - hw, y]);
    if (i < n) pts.push([cx - hw * 0.5, y - h / n * 0.18]);
  }
  for (let i = n; i >= 1; i--) {
    const y = top + (h * i) / n;
    const hw = (w / 2) * Math.pow(i / n, 0.9);
    if (i < n) pts.push([cx + hw * 0.5, y - h / n * 0.18]);
    pts.push([cx + hw, y]);
  }
  return pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("") + `L${cx + 2} ${base}L${cx - 2} ${base}z`;
}

const seed = (i) => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); };
function row(xs, base, hMin, hMax, w) { return xs.map((x, i) => conifer(x, base, hMin + seed(i + x) * (hMax - hMin), w * (0.85 + seed(i * 3 + 1) * 0.3))); }

const FAR = row([10, 28, 46, 64, 82, 100, 118, 136, 154, 246, 264, 282, 300, 318, 336, 354, 372, 390], 172, 70, 104, 22);
const MID = row([6, 30, 54, 78, 102, 126, 150, 250, 274, 298, 322, 346, 370, 394], 196, 108, 150, 32);
const NEAR = row([-6, 22, 52, 84, 116, 284, 316, 348, 380, 410], 236, 160, 226, 46);

export function EfForest({ className = "" }) {
  return (
    <svg className={`ef-forest ${className}`} viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <ellipse cx="200" cy="112" rx="150" ry="120" fill="url(#ef-glow)" />
      <g fill="#8fae9f" opacity=".5">{FAR.map((d, i) => <path key={i} d={d} />)}</g>
      <path d="M196 150H204L286 262H114z" fill="url(#ef-path)" />
      <g fill="#2f6254" opacity=".9">{MID.map((d, i) => <path key={i} d={d} />)}</g>
      <rect x="0" y="150" width="400" height="110" fill="url(#ef-mist)" />
      <g fill="#102f29">{NEAR.map((d, i) => <path key={i} d={d} />)}</g>
      <path d="M150 262Q200 232 250 262z" fill="#f3f9e0" opacity=".22" />
    </svg>
  );
}

// kerangka garis emas tipis ala kartu
export function EfFrame({ className = "" }) {
  return <div className={`ef-frame ${className}`} aria-hidden="true" />;
}

export function EfBloom({ kind = "flw", className = "", style }) {
  return <svg className={`ef-bl ${className}`} style={style} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><use href={`#ef-${kind}`} x="-12" y="-12" width="24" height="24" /></svg>;
}

export function EfDivider({ className = "" }) {
  return (
    <svg className={`ef-div ${className}`} viewBox="0 0 240 28" aria-hidden="true" focusable="false">
      <path d="M8 14H96M144 14H232" stroke="url(#ef-gold)" strokeWidth="1.1" strokeLinecap="round" />
      <g transform="translate(120 14)">
        <use href="#ef-lo" x="-44" y="-7" width="34" height="14" transform="rotate(-10)" /><use href="#ef-lo" x="10" y="-7" width="34" height="14" transform="rotate(10)" />
        <use href="#ef-flw" x="-9" y="-9" width="18" height="18" />
      </g>
    </svg>
  );
}

export function EfGift({ className = "" }) {
  return (
    <svg className={`ef-giftart ${className}`} viewBox="0 0 150 130" aria-hidden="true" focusable="false">
      <rect x="22" y="62" width="106" height="60" rx="3" fill="url(#ef-boxg)" stroke="url(#ef-gold)" strokeWidth="2" />
      <rect x="14" y="46" width="122" height="22" rx="3" fill="url(#ef-boxg)" stroke="url(#ef-gold)" strokeWidth="2" />
      <rect x="68" y="46" width="14" height="76" fill="url(#ef-gold)" opacity=".9" />
      <path d="M75 46C58 22 32 26 40 40C46 48 62 48 75 46zM75 46C92 22 118 26 110 40C104 48 88 48 75 46z" fill="none" stroke="url(#ef-gold)" strokeWidth="2.4" />
      <use href="#ef-lo" x="86" y="26" width="34" height="14" transform="rotate(-24 100 33)" /><use href="#ef-lo" x="30" y="28" width="34" height="14" transform="rotate(204 47 35)" />
      <use href="#ef-rose" x="55" y="26" width="40" height="40" />
    </svg>
  );
}

export function EfIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "#b69a58", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M12 13c1.6 1 2 2.8 0 4.4-2-1.6-1.6-3.4 0-4.4z" /></svg>;
}

// kunang-kunang
export function EfFlies({ n = 12 }) {
  return (
    <div className="ef-flies" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37 + 9) % 94}%`, top: `${(i * 53 + 7) % 86}%`, animationDelay: `${(i % 6) * -1.4}s`, animationDuration: `${5 + (i % 4)}s` }} />
      ))}
    </div>
  );
}

// daun gugur perlahan
export function EfLeaves({ n = 8 }) {
  return (
    <div className="ef-leaves" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 27 + 5) % 95}%`, animationDelay: `${i * -2}s`, animationDuration: `${13 + (i % 5) * 2}s`, "--sz": `${9 + (i % 4) * 3}px`, "--dx": `${(i % 2 ? 1 : -1) * (24 + (i % 3) * 22)}px`, "--pc": i % 3 === 0 ? "#9cc3a8" : i % 3 === 1 ? "#c8ab6a" : "#7fa88a" }} />
      ))}
    </div>
  );
}
