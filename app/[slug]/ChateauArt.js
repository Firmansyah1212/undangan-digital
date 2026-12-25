// Ornamen orisinal tema French Chateau (French Royal Garden), seluruhnya SVG buatan sendiri.
// <FcDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#fc-...">.

function Rose({ id, g }) {
  return (
    <symbol id={id} viewBox="-12 -12 24 24">
      <circle r="11" fill={`url(#${g})`} stroke="rgba(190,100,140,.4)" strokeWidth=".4" />
      <g fill="none" stroke="rgba(160,70,120,.5)" strokeWidth=".6" strokeLinecap="round">
        <path d="M-8 -2C-7 -8 0 -10 5 -7C9 -4 8 3 4 6C0 9 -7 7 -9 2" /><path d="M-4 -1C-3 -5 1 -6 3.6 -3.6C6 -1 5 3 2 4C-1 5 -4 3 -4.6 0.6" /><path d="M-1 0C0 -2 2 -2 2.4 0C2.6 1.6 0.8 2.4 -0.4 1.6" />
      </g>
      <path d="M-9 4C-6 9 2 11 8 7" stroke="rgba(255,255,255,.7)" strokeWidth=".8" fill="none" strokeLinecap="round" />
    </symbol>
  );
}

export function FcDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="fc-pk" cx="42%" cy="40%" r="62%"><stop offset="0" stopColor="#fde4ec" /><stop offset=".55" stopColor="#d9a6a6" /><stop offset="1" stopColor="#d9a6a6" /></radialGradient>
        <radialGradient id="fc-lv" cx="42%" cy="40%" r="62%"><stop offset="0" stopColor="#e6edf5" /><stop offset=".55" stopColor="#b9cde0" /><stop offset="1" stopColor="#829db8" /></radialGradient>
        <radialGradient id="fc-pe" cx="42%" cy="40%" r="62%"><stop offset="0" stopColor="#fff2e8" /><stop offset=".55" stopColor="#f6d7c5" /><stop offset="1" stopColor="#d9a6a6" /></radialGradient>
        <linearGradient id="fc-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e0a6" /><stop offset=".45" stopColor="#d6bd8a" /><stop offset=".75" stopColor="#f1dd9f" /><stop offset="1" stopColor="#b8964a" /></linearGradient>
        <linearGradient id="fc-stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fbf5ea" /><stop offset="1" stopColor="#e3d6bf" /></linearGradient>
        <radialGradient id="fc-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff3b8" stopOpacity="1" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></radialGradient>
        <radialGradient id="fc-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fffbe8" stopOpacity=".95" /><stop offset=".5" stopColor="#fde3d0" stopOpacity=".5" /><stop offset="1" stopColor="#fde3d0" stopOpacity="0" /></radialGradient>
        <Rose id="fc-rose" g="fc-pk" />
        <Rose id="fc-rosel" g="fc-lv" />
        <Rose id="fc-rosep" g="fc-pe" />

        <symbol id="fc-peony" viewBox="-14 -14 28 28">
          {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} transform={`rotate(${r})`} cx="0" cy="-7" rx="6.4" ry="8" fill="url(#fc-pk)" stroke="rgba(190,100,140,.35)" strokeWidth=".4" />)}
          {[30, 90, 150, 210, 270, 330].map((r) => <ellipse key={r} transform={`rotate(${r})`} cx="0" cy="-4.2" rx="4.6" ry="5.6" fill="url(#fc-pe)" opacity=".95" />)}
          <circle r="3.4" fill="#f6d7c5" stroke="rgba(190,100,140,.4)" strokeWidth=".4" /><circle r="1.4" fill="#d6bd8a" />
        </symbol>

        <symbol id="fc-wild" viewBox="-8 -8 16 16">
          {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} transform={`rotate(${r})`} cx="0" cy="-4.2" rx="2.2" ry="3.6" fill="#fffbf4" stroke="#b9cde0" strokeWidth=".4" />)}
          <circle r="1.8" fill="#f2c94c" />
        </symbol>

        <symbol id="fc-star" viewBox="-10 -10 20 20">
          <path d="M0 -10C1 -3 3 -1 10 0C3 1 1 3 0 10C-1 3 -3 1 -10 0C-3 -1 -1 -3 0 -10z" fill="#fff6c8" />
        </symbol>

        <symbol id="fc-bfly" viewBox="-22 -16 44 32">
          <g className="fc-wing l"><path d="M0 0C-8-18-24-16-21-4C-19 4-8 5 0 0z" fill="#b9cde0" stroke="#fff" strokeWidth=".5" /><path d="M0 1C-6 12-16 14-14 7C-13 3-6 1 0 1z" fill="#d9a6a6" /></g>
          <g className="fc-wing r"><path d="M0 0C8-18 24-16 21-4C19 4 8 5 0 0z" fill="#b9cde0" stroke="#fff" strokeWidth=".5" /><path d="M0 1C6 12 16 14 14 7C13 3 6 1 0 1z" fill="#d9a6a6" /></g>
          <ellipse rx="1.4" ry="7" fill="#4f6b88" />
        </symbol>

        <symbol id="fc-crown" viewBox="0 0 60 38">
          <path d="M30 1C37 9 37 19 30 27C23 19 23 9 30 1z" fill="url(#fc-gold)" stroke="#b8964a" strokeWidth=".8" />
          <path d="M27 25C17 26 6 21 4 9C12 11 21 15 28 21z" fill="url(#fc-gold)" stroke="#b8964a" strokeWidth=".8" />
          <path d="M33 25C43 26 54 21 56 9C48 11 39 15 32 21z" fill="url(#fc-gold)" stroke="#b8964a" strokeWidth=".8" />
          <rect x="19" y="26" width="22" height="5" rx="1.6" fill="url(#fc-gold)" stroke="#b8964a" strokeWidth=".8" />
          <path d="M30 31V37M24 31Q22 36 18 36M36 31Q38 36 42 36" stroke="#b8964a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </symbol>

        <symbol id="fc-lantern" viewBox="0 0 30 70">
          <circle cx="15" cy="16" r="15" fill="url(#fc-glow)" opacity=".85" />
          <path d="M15 28V68M9 68H21" stroke="#8a8f9a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 8L22 8L20 26L10 26z" fill="#fff3c4" stroke="#d6bd8a" strokeWidth="1.4" />
          <path d="M6 8Q15 -2 24 8z" fill="#d6bd8a" /><circle cx="15" cy="2.4" r="1.8" fill="#d6bd8a" />
        </symbol>

        <symbol id="fc-tree" viewBox="0 0 100 150">
          <rect x="47" y="112" width="6" height="36" rx="3" fill="#8a6a58" />
          <path d="M50 2C74 26 82 70 68 118Q50 128 32 118C18 70 26 26 50 2z" fill="#8fa383" />
          <path d="M50 8C64 30 68 66 58 112Q50 116 42 112C34 66 38 30 50 8z" fill="#a8b39a" />
          <path d="M50 8C54 40 54 80 50 116" stroke="#7f8c72" strokeWidth=".8" fill="none" opacity=".6" />
        </symbol>

        <symbol id="fc-castle" viewBox="0 0 200 180">
          <circle cx="100" cy="70" r="90" fill="url(#fc-sun)" opacity=".6" />
          <g fill="#fbf5ea" stroke="#cdbfa6" strokeWidth=".8">
            <rect x="70" y="72" width="60" height="98" /><rect x="28" y="98" width="46" height="72" /><rect x="126" y="98" width="46" height="72" />
            <rect x="4" y="102" width="26" height="68" /><rect x="170" y="102" width="26" height="68" />
          </g>
          <g fill="#829db8" stroke="#5f7f9f" strokeWidth=".9" strokeLinejoin="round">
            <path d="M62 74L76 40H124L138 74z" /><path d="M76 40L86 26H114L124 40z" fill="#6f8eab" />
            <path d="M22 100L36 78H66L78 100z" /><path d="M122 100L134 78H164L178 100z" />
            <path d="M0 104L16 70L32 104z" fill="#6f8eab" /><path d="M168 104L184 70L200 104z" fill="#6f8eab" />
          </g>
          <g stroke="#d6bd8a" strokeWidth="1.4" fill="none" strokeLinecap="round"><path d="M100 26V10M96 14H104M62 74H138M22 100H78M122 100H178M0 104H32M168 104H200" /></g>
          <circle cx="100" cy="9" r="2.4" fill="#d6bd8a" />
          <g fill="#a98f6c"><rect x="84" y="24" width="5" height="9" /><rect x="111" y="24" width="5" height="9" /><rect x="46" y="70" width="5" height="9" /><rect x="150" y="70" width="5" height="9" /></g>
          <g fill="#fff3c4" stroke="#d6bd8a" strokeWidth=".8"><rect x="93" y="46" width="14" height="18" rx="7" /><rect x="43" y="84" width="9" height="11" rx="4.5" /><rect x="148" y="84" width="9" height="11" rx="4.5" /><path d="M8 88h5v7H8z" opacity="0" /></g>
          <g fill="#fff3c4" stroke="#d6bd8a" strokeWidth=".7">
            {[78, 95, 112].map((x) => <g key={x}><rect x={x} y="82" width="10" height="24" rx="5" /><rect x={x} y="118" width="10" height="26" rx="5" /></g>)}
            {[36, 54, 138, 156].map((x) => <g key={x}><rect x={x} y="108" width="8" height="18" rx="4" /><rect x={x} y="134" width="8" height="20" rx="4" /></g>)}
            {[10, 176].map((x) => <rect key={x} x={x} y="116" width="10" height="22" rx="5" />)}
          </g>
          <g stroke="#5f7f9f" strokeWidth="1.2">{[73, 90, 107, 124].map((x) => <path key={x} d={`M${x} 82V144`} />)}</g>
          <path d="M74 112H126" stroke="#d6bd8a" strokeWidth="1.6" />
          <g stroke="#d6bd8a" strokeWidth=".9">{[78, 84, 90, 96, 102, 108, 114, 120].map((x) => <path key={x} d={`M${x} 112V118`} />)}</g>
          <path d="M92 170V152Q100 142 108 152V170z" fill="#829db8" stroke="#d6bd8a" strokeWidth="1" />
          <rect x="62" y="168" width="76" height="4" fill="#efe6d6" stroke="#cdbfa6" strokeWidth=".6" /><rect x="56" y="172" width="88" height="4" fill="#e9ddcb" stroke="#cdbfa6" strokeWidth=".6" />
        </symbol>

        <symbol id="fc-dove" viewBox="-20 -16 40 32">
          <path d="M-16 2C-10-6 2-7 9-2L18-7L14 2C10 8 -4 9 -16 2z" fill="#fff" stroke="#c5d5e6" strokeWidth=".6" />
          <path className="fc-dwing" d="M-2-2C-2-15 8-17 13-13C9-9 6-4 3 0z" fill="#fffbf4" stroke="#c5d5e6" strokeWidth=".6" />
          <circle cx="12" cy="-3" r=".9" fill="#4f6b88" /><path d="M18-7L21-6L18-5z" fill="#d6bd8a" />
        </symbol>

        <symbol id="fc-hedge" viewBox="0 0 80 30">
          <rect x="0" y="8" width="80" height="22" rx="5" fill="#8fa383" /><rect x="0" y="8" width="80" height="6" rx="3" fill="#a8b39a" />
          {[10, 40, 70].map((x) => <g key={x}><circle cx={x} cy="6" r="6" fill="#8fa383" /><circle cx={x - 2} cy="4" r="3" fill="#a8b39a" /></g>)}
        </symbol>

        <symbol id="fc-fountain" viewBox="0 0 120 110">
          <ellipse cx="60" cy="100" rx="56" ry="8" fill="#b9cde0" stroke="#cdbfa6" strokeWidth="1" />
          <path d="M8 96C8 86 112 86 112 96C112 106 8 106 8 96z" fill="url(#fc-stone)" stroke="#cdbfa6" strokeWidth="1" />
          <path d="M46 92Q60 84 74 92L70 62H50z" fill="url(#fc-stone)" stroke="#cdbfa6" strokeWidth=".8" />
          <path d="M26 62C26 54 94 54 94 62C94 70 26 70 26 62z" fill="url(#fc-stone)" stroke="#cdbfa6" strokeWidth="1" />
          <path d="M54 56Q60 44 66 56L64 34H56z" fill="url(#fc-stone)" stroke="#cdbfa6" strokeWidth=".8" />
          <path d="M42 36C42 30 78 30 78 36C78 42 42 42 42 36z" fill="url(#fc-stone)" stroke="#cdbfa6" strokeWidth="1" />
          <g className="fc-water" stroke="#9fc0de" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".9"><path d="M60 32C60 8 40 8 34 48M60 32C60 8 80 8 86 48M60 32V10M50 54C38 62 32 64 28 74M70 54C82 62 88 64 92 74" /></g>
          <circle cx="60" cy="26" r="3" fill="url(#fc-gold)" />
        </symbol>
      </defs>
    </svg>
  );
}

const GARDEN = [[18, "#fc-rose"], [46, "#fc-wild"], [74, "#fc-peony"], [108, "#fc-rosel"], [140, "#fc-wild"], [172, "#fc-rosep"], [228, "#fc-rose"], [262, "#fc-wild"], [294, "#fc-peony"], [326, "#fc-rosel"], [358, "#fc-rosep"], [384, "#fc-wild"]];

// Pemandangan château Prancis, taman formal ala Versailles, air mancur, gerbang besi tempa.
export function FcScene({ className = "" }) {
  return (
    <svg className={`fc-scene ${className}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <g className="fc-cl fc-cl1"><ellipse cx="60" cy="58" rx="50" ry="10" /><ellipse cx="86" cy="50" rx="30" ry="12" /></g>
      <g className="fc-cl fc-cl2"><ellipse cx="300" cy="40" rx="44" ry="9" /><ellipse cx="320" cy="34" rx="24" ry="10" /></g>
      <circle className="fc-sunglow" cx="312" cy="64" r="46" fill="url(#fc-sun)" />
      <path className="fc-far" d="M-10 190Q60 160 130 184T280 176T420 188V300H-10z" />
      <use className="fc-castle" href="#fc-castle" x="104" y="62" width="192" height="173" />
      <path className="fc-hill" d="M-10 238Q90 206 200 228T420 222V300H-10z" />
      <path className="fc-road" d="M180 300L192 234H208L220 300z" />
      <use href="#fc-hedge" x="112" y="238" width="68" height="26" /><use href="#fc-hedge" x="220" y="238" width="68" height="26" />
      <use href="#fc-hedge" x="92" y="256" width="86" height="30" /><use href="#fc-hedge" x="222" y="256" width="86" height="30" />
      <use href="#fc-fountain" x="174" y="238" width="52" height="48" />
      <use href="#fc-tree" x="-6" y="132" width="64" height="96" />
      <use href="#fc-tree" x="342" y="132" width="64" height="96" />
      <use href="#fc-tree" x="52" y="170" width="46" height="69" />
      <use href="#fc-tree" x="302" y="170" width="46" height="69" />
      <path className="fc-lawn" d="M-10 282Q100 268 200 284T420 274V300H-10z" />
      <g className="fc-fence">
        <g stroke="#5f7f9f" strokeWidth="1.6" strokeLinecap="round">{[0, 12, 24, 36, 48, 60, 72, 84, 96].map((x) => <path key={x} d={`M${x + 4} 292V266`} />)}{[304, 316, 328, 340, 352, 364, 376, 388, 400].map((x) => <path key={x} d={`M${x - 4} 292V266`} />)}</g>
        <g fill="#d6bd8a">{[0, 12, 24, 36, 48, 60, 72, 84, 96].map((x) => <path key={x} d={`M${x + 4} 261L${x + 7} 267H${x + 1}z`} />)}{[304, 316, 328, 340, 352, 364, 376, 388, 400].map((x) => <path key={x} d={`M${x - 4} 261L${x - 1} 267H${x - 7}z`} />)}</g>
        <g stroke="#5f7f9f" strokeWidth="1.2" fill="none"><path d="M0 274H104M296 274H400" />{[10, 34, 58, 82, 316, 340, 364, 388].map((x) => <path key={x} d={`M${x} 274c6-8 12-8 12 0s-6 8-12 0`} />)}</g>
        {[104, 296].map((x) => (
          <g key={x}><rect x={x - 8} y="252" width="16" height="44" fill="url(#fc-stone)" stroke="#cdbfa6" strokeWidth=".8" /><rect x={x - 11} y="248" width="22" height="7" fill="url(#fc-stone)" stroke="#cdbfa6" strokeWidth=".8" /><circle cx={x} cy="243" r="5" fill="url(#fc-gold)" /></g>
        ))}
      </g>
      <use className="fc-lan" href="#fc-lantern" x="84" y="220" width="16" height="37" />
      <use className="fc-lan" href="#fc-lantern" x="300" y="220" width="16" height="37" style={{ animationDelay: "-1.4s" }} />
      <g className="fc-garden">{GARDEN.map(([x, id], i) => <use key={i} href={id} x={x - 9} y={280 + (i % 3) * 4} width={16 + (i % 2) * 4} height={16 + (i % 2) * 4} />)}</g>
      <g className="fc-doves"><use href="#fc-dove" x="120" y="40" width="22" height="18" /><use href="#fc-dove" x="148" y="52" width="16" height="13" /></g>
    </svg>
  );
}

export function FcDivider({ className = "" }) {
  return (
    <svg className={`fc-div ${className}`} viewBox="0 0 240 28" aria-hidden="true" focusable="false">
      <path d="M6 14C40 6 70 22 100 14M140 14C170 6 200 22 234 14" stroke="#d6bd8a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <use href="#fc-crown" x="106" y="3" width="28" height="18" />
      <use href="#fc-star" x="92" y="8" width="10" height="10" /><use href="#fc-star" x="138" y="8" width="10" height="10" />
    </svg>
  );
}

export function FcMono({ a, b, className = "" }) {
  return (
    <svg className={`fc-mono ${className}`} viewBox="0 0 120 124" role="img" aria-label={`Monogram ${a} dan ${b}`}>
      <use href="#fc-crown" x="40" y="0" width="40" height="25" />
      <circle cx="60" cy="72" r="40" fill="#fffaf0" stroke="url(#fc-gold)" strokeWidth="2" />
      <circle cx="60" cy="72" r="34" fill="none" stroke="#b9cde0" strokeWidth=".9" strokeDasharray="2 3" />
      <use href="#fc-rose" x="12" y="92" width="22" height="22" /><use href="#fc-rosel" x="86" y="92" width="22" height="22" />
      <text x="60" y="82" textAnchor="middle" fontFamily="'Cinzel','Cormorant Garamond',serif" fontSize="25" fill="#4f6b88">{a}<tspan fill="#d6bd8a" fontSize="15"> &amp; </tspan>{b}</text>
    </svg>
  );
}

export function FcGift({ className = "" }) {
  return (
    <svg className={`fc-gift ${className}`} viewBox="0 0 150 130" aria-hidden="true" focusable="false">
      <use href="#fc-crown" x="55" y="0" width="40" height="25" />
      <rect x="24" y="64" width="102" height="58" rx="4" fill="#d9a6a6" stroke="url(#fc-gold)" strokeWidth="2" />
      <rect x="16" y="50" width="118" height="20" rx="4" fill="#b9cde0" stroke="url(#fc-gold)" strokeWidth="2" />
      <rect x="67" y="50" width="16" height="72" fill="#fff9f0" opacity=".9" />
      <path d="M75 50C58 22 30 24 38 38C44 48 62 50 75 50zM75 50C92 22 120 24 112 38C106 48 88 50 75 50z" fill="#fff9f0" stroke="#d6bd8a" strokeWidth="1.4" />
      <circle cx="75" cy="48" r="6" fill="url(#fc-gold)" />
      <use href="#fc-rose" x="30" y="78" width="20" height="20" /><use href="#fc-wild" x="100" y="86" width="18" height="18" /><use href="#fc-peony" x="40" y="100" width="18" height="18" />
    </svg>
  );
}

export function FcCrown({ className = "" }) {
  return <svg className={`fc-crownart ${className}`} viewBox="0 0 60 38" aria-hidden="true" focusable="false"><use href="#fc-crown" width="60" height="38" /></svg>;
}

export function FcBloom({ kind = "rose", className = "", style }) {
  const id = { rose: "#fc-rose", peony: "#fc-peony", wild: "#fc-wild", rosel: "#fc-rosel", rosep: "#fc-rosep" }[kind] || "#fc-rose";
  return <svg className={`fc-bl ${className}`} style={style} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><use href={id} x="-12" y="-12" width="24" height="24" /></svg>;
}

export function FcBfly({ className = "", style }) {
  return <svg className={`fc-bf ${className}`} style={style} viewBox="-22 -16 44 32" aria-hidden="true" focusable="false"><use href="#fc-bfly" x="-22" y="-16" width="44" height="32" /></svg>;
}

export function FcChateauMini({ className = "" }) {
  return <svg className={`fc-castlemini ${className}`} viewBox="0 0 200 180" aria-hidden="true" focusable="false"><use href="#fc-castle" width="200" height="180" /></svg>;
}

export function FcFountain({ className = "" }) {
  return <svg className={`fc-fountainart ${className}`} viewBox="0 0 120 110" aria-hidden="true" focusable="false"><use href="#fc-fountain" width="120" height="110" /></svg>;
}

export function FcLantern({ className = "" }) {
  return <svg className={`fc-lanternart ${className}`} viewBox="0 0 30 70" aria-hidden="true" focusable="false"><use href="#fc-lantern" width="30" height="70" /></svg>;
}

// Tangga istana dengan karpet merah muda (dekorasi bagian acara).
export function FcSteps({ className = "" }) {
  return (
    <svg className={`fc-steps ${className}`} viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 14} y={30 + i * 12} width={360 - i * 28} height="14" fill="url(#fc-stone)" stroke="#829db8" strokeWidth=".8" />)}
      <path d="M176 30H224L252 90H148z" fill="#d9a6a6" stroke="#d9a6a6" strokeWidth=".8" />
      <path d="M182 30L156 90M218 30L244 90" stroke="url(#fc-gold)" strokeWidth="2" />
      {[34, 366].map((x) => <g key={x}><rect x={x - 8} y="6" width="16" height="30" fill="url(#fc-stone)" stroke="#829db8" strokeWidth=".8" /><circle cx={x} cy="4" r="5" fill="url(#fc-gold)" /></g>)}
    </svg>
  );
}

export function FcSparkles({ n = 12 }) {
  return (
    <div className="fc-sparks" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37 + 9) % 94}%`, top: `${(i * 53 + 7) % 86}%`, animationDelay: `${(i % 6) * -1.2}s`, animationDuration: `${4 + (i % 4)}s` }} />
      ))}
    </div>
  );
}

export function FcPetals({ n = 8 }) {
  return (
    <div className="fc-petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 27 + 5) % 95}%`, animationDelay: `${i * -2}s`, animationDuration: `${12 + (i % 5) * 2}s`, "--sz": `${10 + (i % 4) * 3}px`, "--dx": `${(i % 2 ? 1 : -1) * (28 + (i % 3) * 22)}px`, "--pc": i % 3 === 0 ? "#d9a6a6" : i % 3 === 1 ? "#b9cde0" : "#f6d7c5" }} />
      ))}
    </div>
  );
}

export function FcIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "#b8964a", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2M12 3v1.6M12 20.4V22" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><path d="M9.6 9l1 1 1.4-2 1.4 2 1-1v2.4H9.6z" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M12 13l.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3z" /></svg>;
}

export function FcDove({ className = "", style }) {
  return <svg className={`fc-dv ${className}`} style={style} viewBox="-20 -16 40 32" aria-hidden="true" focusable="false"><use href="#fc-dove" x="-20" y="-16" width="40" height="32" /></svg>;
}
