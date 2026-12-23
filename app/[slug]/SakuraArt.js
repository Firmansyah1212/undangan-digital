// Ornamen orisinal tema Sakura Serenity (Japanese Spring Wedding), semuanya SVG buatan sendiri.
// <SkDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#sk-...">.

function Bloom({ id, g }) {
  return (
    <symbol id={id} viewBox="-12 -12 24 24">
      {[0, 72, 144, 216, 288].map((r) => (
        <path key={r} transform={`rotate(${r})`} d="M0 -1.6C-5 -4 -7 -9.4 -2.8 -11.2L0 -9.2L2.8 -11.2C7 -9.4 5 -4 0 -1.6z" fill={`url(#${g})`} stroke="rgba(214,110,140,.45)" strokeWidth=".35" />
      ))}
      <g stroke="#d5b477" strokeWidth=".5" strokeLinecap="round">
        {[0, 51, 103, 154, 206, 257, 309].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 0V-4.2" />)}
      </g>
      <g fill="#d5b477">{[0, 51, 103, 154, 206, 257, 309].map((r) => <circle key={r} transform={`rotate(${r}) translate(0 -4.4)`} r=".7" />)}</g>
      <circle r="1.2" fill="#e7708f" />
    </symbol>
  );
}

export function SkDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="sk-pet" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#f08fab" /><stop offset=".42" stopColor="#f6b8ca" /><stop offset="1" stopColor="#fde9ef" /></radialGradient>
        <radialGradient id="sk-petw" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#f4a9bd" /><stop offset=".4" stopColor="#fbd9e3" /><stop offset="1" stopColor="#fffafb" /></radialGradient>
        <radialGradient id="sk-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff3d8" stopOpacity=".95" /><stop offset=".5" stopColor="#ffd9c4" stopOpacity=".55" /><stop offset="1" stopColor="#ffd9c4" stopOpacity="0" /></radialGradient>
        <radialGradient id="sk-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe6a6" stopOpacity="1" /><stop offset="1" stopColor="#ffe6a6" stopOpacity="0" /></radialGradient>
        <linearGradient id="sk-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd49c" /><stop offset=".5" stopColor="#d5b477" /><stop offset="1" stopColor="#f0dba8" /></linearGradient>
        <linearGradient id="sk-pond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5e6f2" /><stop offset="1" stopColor="#bcd3e9" /></linearGradient>
        <Bloom id="sk-bloom" g="sk-pet" />
        <Bloom id="sk-bloomw" g="sk-petw" />

        <symbol id="sk-tree" viewBox="0 0 200 260">
          <path d="M96 260C100 214 92 180 80 150C70 126 52 112 36 100M92 190C112 170 130 160 152 148M82 148C92 128 108 112 122 98" stroke="#7a5a4c" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M94 260C98 220 90 190 84 160" stroke="#5f4338" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".5" />
          <g>
            <ellipse cx="100" cy="74" rx="78" ry="56" fill="#f6bfd0" />
            <ellipse cx="46" cy="104" rx="44" ry="34" fill="#f9d0dc" />
            <ellipse cx="156" cy="108" rx="42" ry="32" fill="#f4b3c6" />
            <ellipse cx="104" cy="46" rx="52" ry="34" fill="#fbdbe4" />
            <ellipse cx="72" cy="66" rx="30" ry="20" fill="#fde9ef" opacity=".85" />
            <ellipse cx="134" cy="130" rx="34" ry="16" fill="#ee9fb7" opacity=".5" />
            <ellipse cx="60" cy="128" rx="30" ry="12" fill="#ee9fb7" opacity=".4" />
          </g>
          {[[60, 54, 16], [108, 36, 18], [150, 64, 16], [90, 86, 18], [40, 100, 14], [158, 112, 15], [124, 100, 14], [78, 120, 12], [112, 140, 11]].map(([x, y, s], i) => (
            <use key={i} href={i % 2 ? "#sk-bloomw" : "#sk-bloom"} x={x - s} y={y - s} width={s * 2} height={s * 2} />
          ))}
        </symbol>

        <symbol id="sk-lantern" viewBox="0 0 30 56">
          <circle cx="15" cy="26" r="22" fill="url(#sk-glow)" opacity=".6" />
          <rect x="9" y="3" width="12" height="4" rx="1" fill="#3a2a22" />
          <ellipse cx="15" cy="27" rx="12" ry="17" fill="#c64f5e" />
          <ellipse cx="15" cy="27" rx="12" ry="17" fill="url(#sk-glow)" opacity=".38" />
          <g stroke="#7e2431" strokeWidth=".7" fill="none"><path d="M3.4 22C9 26 21 26 26.6 22M3 27C9 31 21 31 27 27M3.4 32C9 36 21 36 26.6 32M15 10V44" /></g>
          <rect x="9" y="42" width="12" height="4" rx="1" fill="#3a2a22" />
          <path d="M15 46V54" stroke="#d5b477" strokeWidth="1.4" /><circle cx="15" cy="54" r="1.6" fill="#d5b477" />
        </symbol>

        <symbol id="sk-crane" viewBox="0 0 64 44">
          <path d="M2 14C14 8 24 12 30 20C36 12 48 8 62 14C50 14 42 20 34 26L30 24L26 26C20 20 12 14 2 14z" fill="#fff" stroke="#c7ccd6" strokeWidth=".7" />
          <path d="M2 14C6 12.4 10 12 13 12.6L10 16zM62 14C58 12.4 54 12 51 12.6L54 16z" fill="#2c2c34" />
          <ellipse cx="30" cy="26" rx="8" ry="4.4" fill="#fff" stroke="#c7ccd6" strokeWidth=".7" />
          <path d="M37 24C42 22 44 16 46 10C46.6 8.4 48 8 49 9" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M37 24C42 22 44 16 46 10C46.6 8.4 48 8 49 9" stroke="#c7ccd6" strokeWidth=".6" fill="none" />
          <path d="M49 9L55 10L49.4 11.2z" fill="#c9a24a" /><circle cx="47.6" cy="9" r="2" fill="#c64f5e" />
          <path d="M22 28L8 38M24 29L12 42" stroke="#46464e" strokeWidth=".9" strokeLinecap="round" />
        </symbol>

        <symbol id="sk-fan" viewBox="0 0 130 96">
          <path d="M65 92L4 38C26 12 104 12 126 38z" fill="#fff6ee" stroke="#a94350" strokeWidth="2" />
          <path d="M65 92L4 38C8 33 12 30 16 27L65 92L114 27C118 30 122 33 126 38z" fill="none" />
          <g stroke="#e5c9bd" strokeWidth=".8">{[-52, -38, -24, -10, 4, 18, 32, 46].map((a) => <path key={a} d="M65 92L65 22" transform={`rotate(${a} 65 92)`} />)}</g>
          <path d="M65 92L4 38C26 12 104 12 126 38" fill="none" stroke="#d5b477" strokeWidth="1" transform="translate(0 6)" opacity=".7" />
          <use href="#sk-bloom" x="36" y="36" width="26" height="26" /><use href="#sk-bloomw" x="70" y="30" width="22" height="22" /><use href="#sk-bloom" x="58" y="58" width="16" height="16" />
          <path d="M20 46C34 42 40 60 52 54M96 50C84 44 78 62 70 54" stroke="#9db89a" strokeWidth="1.2" fill="none" />
          <circle cx="65" cy="92" r="3.6" fill="#a94350" />
        </symbol>
      </defs>
    </svg>
  );
}

const PETS = [[38, 70], [74, 40], [112, 56], [150, 28], [188, 52], [228, 36], [264, 62], [300, 40]];

// Ranting sakura untuk sudut/tepi: ditempatkan lewat CSS (flip dengan scale).
export function SkBranch({ className = "", dense = true }) {
  return (
    <svg className={`sk-branch ${className}`} viewBox="0 0 330 180" aria-hidden="true" focusable="false">
      <g className="sk-bsway">
        <path d="M-6 22C58 34 112 8 170 50C216 82 272 96 336 88" stroke="#7a5a4c" strokeWidth="5.6" fill="none" strokeLinecap="round" />
        <path d="M110 24C120 58 112 92 98 118M178 54C190 84 188 118 176 146M236 84C250 108 252 134 244 156M60 30C66 54 62 78 52 96" stroke="#7a5a4c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        {PETS.map(([x, y], i) => (
          <use key={i} href={i % 3 ? "#sk-bloom" : "#sk-bloomw"} x={x - 14 + (i % 2) * 2} y={y - 14 + (i % 3) * 4} width={28 - (i % 3) * 3} height={28 - (i % 3) * 3} />
        ))}
        {dense && [[98, 118, 12], [176, 146, 13], [244, 156, 12], [52, 96, 11], [138, 80, 14], [206, 100, 13], [20, 28, 15], [282, 96, 11]].map(([x, y, s], i) => (
          <use key={`d${i}`} href={i % 2 ? "#sk-bloom" : "#sk-bloomw"} x={x - s} y={y - s} width={s * 2} height={s * 2} />
        ))}
        <g fill="#f08fab">{[[84, 20], [150, 36], [214, 66], [258, 80], [124, 110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" />)}</g>
      </g>
    </svg>
  );
}

// Pemandangan taman Jepang musim semi. variant "sunset" mengganti warna lewat CSS variable pada induk.
export function SkScene({ className = "", bridge = true }) {
  return (
    <svg className={`sk-scene ${className}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <circle className="sk-halo" cx="312" cy="78" r="96" fill="url(#sk-sun)" />
      <circle className="sk-sundisc" cx="312" cy="78" r="21" />
      <g className="sk-cl sk-cl1"><ellipse cx="70" cy="58" rx="60" ry="7" /><ellipse cx="100" cy="68" rx="44" ry="5" /></g>
      <g className="sk-cl sk-cl2"><ellipse cx="250" cy="42" rx="48" ry="6" /><ellipse cx="226" cy="52" rx="34" ry="4.4" /></g>
      <path className="sk-fuji" d="M30 214C104 196 148 126 180 108Q198 98 216 108C250 126 292 196 380 214z" />
      <path className="sk-snow" d="M180 108Q198 98 216 108C224 113 230 119 234 127L220 122L210 133L198 120L186 133L176 123L162 128C166 119 172 113 180 108z" />
      <ellipse className="sk-mist" cx="200" cy="208" rx="240" ry="14" />
      <path className="sk-hill" d="M-10 218Q60 196 130 214T290 208T420 216V300H-10z" />
      <rect className="sk-water" x="-10" y="226" width="420" height="80" />
      <g className="sk-reflect" transform="matrix(1 0 0 -.5 0 440)"><path className="sk-fuji" d="M30 214C104 196 148 126 180 108Q198 98 216 108C250 126 292 196 380 214z" /></g>
      <g className="sk-ripple"><path d="M60 250H140M220 262H330M120 276H210M280 244H350" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".6" /></g>
      {bridge && (
        <g>
          <g opacity=".22" transform="matrix(1 0 0 -.6 0 392)"><path d="M108 238Q200 190 292 238" stroke="#b53a49" strokeWidth="7" fill="none" /></g>
          <path d="M108 240Q200 192 292 240" stroke="#8e2c3a" strokeWidth="9" fill="none" />
          <path d="M108 236Q200 188 292 236" stroke="#c64f5e" strokeWidth="6" fill="none" />
          <path d="M108 226Q200 178 292 226" stroke="#c64f5e" strokeWidth="2.4" fill="none" />
          <g stroke="#a94350" strokeWidth="2.4">{[130, 156, 184, 216, 244, 270].map((x, i) => <path key={x} d={`M${x} ${[224, 212, 204, 204, 212, 224][i]}V${[236, 226, 220, 220, 226, 236][i]}`} />)}</g>
          <path d="M104 240H116M284 240H296" stroke="#3a2a22" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
      <use href="#sk-tree" x="-44" y="64" width="190" height="247" />
      <g transform="translate(400 0) scale(-1 1)"><use href="#sk-tree" x="-52" y="40" width="210" height="273" /></g>
      <use className="sk-lan" href="#sk-lantern" x="150" y="224" width="20" height="38" />
      <g className="sk-birds">
        <use href="#sk-crane" x="150" y="60" width="38" height="26" /><use href="#sk-crane" x="196" y="82" width="26" height="18" />
      </g>
      <path className="sk-bank" d="M-10 280Q90 262 200 284T420 272V300H-10z" />
      <g className="sk-ground">{[[40, 288], [86, 292], [132, 286], [214, 294], [270, 288], [330, 292], [372, 286]].map(([x, y], i) => <use key={i} href={i % 2 ? "#sk-bloomw" : "#sk-bloom"} x={x - 5} y={y - 5} width="10" height="10" />)}</g>
    </svg>
  );
}

export function SkDivider({ className = "" }) {
  return (
    <svg className={`sk-div ${className}`} viewBox="0 0 240 28" aria-hidden="true" focusable="false">
      <path d="M6 14C40 6 70 22 102 14M138 14C170 6 200 22 234 14" stroke="#d5b477" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <use href="#sk-bloom" x="104" y="2" width="24" height="24" /><use href="#sk-bloomw" x="90" y="8" width="12" height="12" /><use href="#sk-bloomw" x="130" y="8" width="12" height="12" />
    </svg>
  );
}

export function SkMono({ a, b, className = "" }) {
  return (
    <svg className={`sk-mono ${className}`} viewBox="0 0 120 120" role="img" aria-label={`Monogram ${a} dan ${b}`}>
      <circle cx="60" cy="62" r="40" fill="#fffaf8" stroke="url(#sk-gold)" strokeWidth="1.6" />
      <circle cx="60" cy="62" r="34" fill="none" stroke="#f4b7c8" strokeWidth=".9" strokeDasharray="2 3" />
      <use href="#sk-bloom" x="44" y="4" width="32" height="32" />
      <use href="#sk-bloomw" x="14" y="46" width="18" height="18" /><use href="#sk-bloomw" x="88" y="46" width="18" height="18" />
      <text x="60" y="72" textAnchor="middle" fontFamily="'Cormorant Garamond',Georgia,serif" fontStyle="italic" fontSize="29" fill="#a94350">{a}<tspan fill="#d5b477" fontSize="17"> &amp; </tspan>{b}</text>
    </svg>
  );
}

export function SkGift({ className = "" }) {
  return (
    <svg className={`sk-gift ${className}`} viewBox="0 0 150 120" aria-hidden="true" focusable="false">
      <rect x="22" y="56" width="106" height="58" rx="4" fill="#fff1f4" stroke="#f4b7c8" strokeWidth="1.6" />
      <rect x="14" y="42" width="122" height="20" rx="4" fill="#fde0e8" stroke="#f4b7c8" strokeWidth="1.6" />
      <rect x="66" y="42" width="18" height="72" fill="#f08fab" opacity=".9" />
      <path d="M75 42C58 12 28 14 36 30C42 40 62 42 75 42zM75 42C92 12 122 14 114 30C108 40 88 42 75 42z" fill="#f4a9bd" stroke="#e7708f" strokeWidth="1.2" />
      <circle cx="75" cy="40" r="6" fill="#e7708f" />
      <use href="#sk-bloom" x="30" y="70" width="22" height="22" /><use href="#sk-bloomw" x="100" y="80" width="20" height="20" /><use href="#sk-bloom" x="46" y="94" width="14" height="14" />
    </svg>
  );
}

export function SkFan({ className = "", style }) {
  return <svg className={`sk-fanart ${className}`} style={style} viewBox="0 0 130 96" aria-hidden="true" focusable="false"><use href="#sk-fan" width="130" height="96" /></svg>;
}

export function SkCrane({ className = "" }) {
  return <svg className={`sk-craneart ${className}`} viewBox="0 0 64 44" aria-hidden="true" focusable="false"><use href="#sk-crane" width="64" height="44" /></svg>;
}

export function SkLantern({ className = "" }) {
  return <svg className={`sk-lanternart ${className}`} viewBox="0 0 30 56" aria-hidden="true" focusable="false"><use href="#sk-lantern" width="30" height="56" /></svg>;
}

export function SkBloom({ className = "", style, w = false }) {
  return <svg className={`sk-bl ${className}`} style={style} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><use href={w ? "#sk-bloomw" : "#sk-bloom"} x="-12" y="-12" width="24" height="24" /></svg>;
}

// Kelopak jatuh (CSS), posisi deterministik agar aman untuk SSR.
export function SkPetals({ n = 10 }) {
  return (
    <div className="sk-petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 23 + 4) % 96}%`, animationDelay: `${i * -1.7}s`, animationDuration: `${11 + (i % 5) * 2}s`, "--sz": `${10 + (i % 4) * 3}px`, "--dx": `${(i % 2 ? 1 : -1) * (30 + (i % 3) * 22)}px` }} />
      ))}
    </div>
  );
}

export function SkIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "#a94350", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>;
}
