// Ornamen orisinal tema Enchanted Fairytale (Luxury Fairytale Wedding), seluruhnya SVG buatan sendiri.
// <FtDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#ft-...">.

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

export function FtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ft-pk" cx="42%" cy="40%" r="62%"><stop offset="0" stopColor="#fde4ec" /><stop offset=".55" stopColor="#f3c8d7" /><stop offset="1" stopColor="#e69bb8" /></radialGradient>
        <radialGradient id="ft-lv" cx="42%" cy="40%" r="62%"><stop offset="0" stopColor="#f1e9fb" /><stop offset=".55" stopColor="#c9b7e8" /><stop offset="1" stopColor="#9d84cc" /></radialGradient>
        <radialGradient id="ft-pe" cx="42%" cy="40%" r="62%"><stop offset="0" stopColor="#fff2e8" /><stop offset=".55" stopColor="#f6d7c5" /><stop offset="1" stopColor="#ebaa94" /></radialGradient>
        <linearGradient id="ft-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e0a6" /><stop offset=".45" stopColor="#d6b66f" /><stop offset=".75" stopColor="#f1dd9f" /><stop offset="1" stopColor="#b8964a" /></linearGradient>
        <linearGradient id="ft-stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3ecf7" /><stop offset="1" stopColor="#d6cbe6" /></linearGradient>
        <radialGradient id="ft-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff3b8" stopOpacity="1" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></radialGradient>
        <radialGradient id="ft-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fffbe8" stopOpacity=".95" /><stop offset=".5" stopColor="#fde3d0" stopOpacity=".5" /><stop offset="1" stopColor="#fde3d0" stopOpacity="0" /></radialGradient>
        <Rose id="ft-rose" g="ft-pk" />
        <Rose id="ft-rosel" g="ft-lv" />
        <Rose id="ft-rosep" g="ft-pe" />

        <symbol id="ft-peony" viewBox="-14 -14 28 28">
          {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} transform={`rotate(${r})`} cx="0" cy="-7" rx="6.4" ry="8" fill="url(#ft-pk)" stroke="rgba(190,100,140,.35)" strokeWidth=".4" />)}
          {[30, 90, 150, 210, 270, 330].map((r) => <ellipse key={r} transform={`rotate(${r})`} cx="0" cy="-4.2" rx="4.6" ry="5.6" fill="url(#ft-pe)" opacity=".95" />)}
          <circle r="3.4" fill="#f6d7c5" stroke="rgba(190,100,140,.4)" strokeWidth=".4" /><circle r="1.4" fill="#d6b66f" />
        </symbol>

        <symbol id="ft-wild" viewBox="-8 -8 16 16">
          {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} transform={`rotate(${r})`} cx="0" cy="-4.2" rx="2.2" ry="3.6" fill="#f4eefc" stroke="#c9b7e8" strokeWidth=".4" />)}
          <circle r="1.8" fill="#f2c94c" />
        </symbol>

        <symbol id="ft-star" viewBox="-10 -10 20 20">
          <path d="M0 -10C1 -3 3 -1 10 0C3 1 1 3 0 10C-1 3 -3 1 -10 0C-3 -1 -1 -3 0 -10z" fill="#fff6c8" />
        </symbol>

        <symbol id="ft-bfly" viewBox="-22 -16 44 32">
          <g className="ft-wing l"><path d="M0 0C-8-18-24-16-21-4C-19 4-8 5 0 0z" fill="#c9b7e8" stroke="#fff" strokeWidth=".5" /><path d="M0 1C-6 12-16 14-14 7C-13 3-6 1 0 1z" fill="#f3c8d7" /></g>
          <g className="ft-wing r"><path d="M0 0C8-18 24-16 21-4C19 4 8 5 0 0z" fill="#c9b7e8" stroke="#fff" strokeWidth=".5" /><path d="M0 1C6 12 16 14 14 7C13 3 6 1 0 1z" fill="#f3c8d7" /></g>
          <ellipse rx="1.4" ry="7" fill="#79629c" />
        </symbol>

        <symbol id="ft-crown" viewBox="0 0 60 38">
          <path d="M6 32L2 10L16 20L30 4L44 20L58 10L54 32z" fill="url(#ft-gold)" stroke="#b8964a" strokeWidth=".8" />
          <rect x="6" y="30" width="48" height="6" rx="1.5" fill="url(#ft-gold)" stroke="#b8964a" strokeWidth=".8" />
          <circle cx="2" cy="9" r="2.6" fill="#f3c8d7" /><circle cx="30" cy="3.6" r="3" fill="#c9b7e8" stroke="#fff" strokeWidth=".6" /><circle cx="58" cy="9" r="2.6" fill="#f3c8d7" />
          <circle cx="18" cy="33" r="1.6" fill="#79629c" /><circle cx="30" cy="33" r="1.8" fill="#e69bb8" /><circle cx="42" cy="33" r="1.6" fill="#79629c" />
        </symbol>

        <symbol id="ft-lantern" viewBox="0 0 30 70">
          <circle cx="15" cy="16" r="15" fill="url(#ft-glow)" opacity=".85" />
          <path d="M15 28V68M9 68H21" stroke="#8b7aa8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 8L22 8L20 26L10 26z" fill="#fff3c4" stroke="#d6b66f" strokeWidth="1.4" />
          <path d="M6 8Q15 -2 24 8z" fill="#d6b66f" /><circle cx="15" cy="2.4" r="1.8" fill="#d6b66f" />
        </symbol>

        <symbol id="ft-tree" viewBox="0 0 100 150">
          <rect x="47" y="86" width="6" height="60" rx="3" fill="#8a6a58" />
          <ellipse cx="50" cy="52" rx="42" ry="46" fill="#9ccaa4" />
          <ellipse cx="34" cy="62" rx="26" ry="28" fill="#aedab4" /><ellipse cx="68" cy="44" rx="26" ry="26" fill="#86bb93" />
          <ellipse cx="46" cy="30" rx="20" ry="14" fill="#c4e8c8" opacity=".85" />
          {[[26, 50], [60, 30], [74, 62], [44, 74], [40, 36], [62, 86]].map(([x, y], i) => <use key={i} href={i % 2 ? "#ft-rose" : "#ft-peony"} x={x - 7} y={y - 7} width="14" height="14" />)}
        </symbol>

        <symbol id="ft-castle" viewBox="0 0 200 180">
          <circle cx="100" cy="70" r="90" fill="url(#ft-sun)" opacity=".6" />
          <g fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth=".8">
            <rect x="74" y="74" width="52" height="96" /><rect x="22" y="104" width="40" height="66" /><rect x="138" y="104" width="40" height="66" />
            <rect x="54" y="56" width="20" height="114" /><rect x="126" y="56" width="20" height="114" /><rect x="92" y="34" width="16" height="44" />
            <rect x="6" y="116" width="22" height="54" /><rect x="172" y="116" width="22" height="54" />
          </g>
          <g fill="#c9b7e8" stroke="#a48ccc" strokeWidth=".8">
            <path d="M50 58L64 14L78 58z" /><path d="M122 58L136 14L150 58z" /><path d="M88 36L100 -2L112 36z" /><path d="M18 118L28 82L38 118z" fill="#f3c8d7" stroke="#d99ab5" /><path d="M162 118L172 82L182 118z" fill="#f3c8d7" stroke="#d99ab5" /><path d="M2 118L17 90L32 118z" fill="#f3c8d7" stroke="#d99ab5" /><path d="M168 118L183 90L198 118z" fill="#f3c8d7" stroke="#d99ab5" />
          </g>
          <path d="M64 14V2L78 8L64 14M136 14V2L150 8L136 14M100 -2V-14L114 -8L100 -2" fill="#e69bb8" stroke="#d99ab5" strokeWidth=".6" />
          <g stroke="#d6b66f" strokeWidth="1.4" fill="none"><path d="M64 14V0M136 14V0M100 -2V-16" /></g>
          <g fill="#fff3b8"><rect x="94" y="46" width="12" height="14" rx="6" /><rect x="60" y="76" width="8" height="14" rx="4" /><rect x="132" y="76" width="8" height="14" rx="4" /><rect x="84" y="100" width="10" height="18" rx="5" /><rect x="106" y="100" width="10" height="18" rx="5" /><rect x="30" y="126" width="8" height="12" rx="4" /><rect x="162" y="126" width="8" height="12" rx="4" /></g>
          <path d="M88 170V144Q100 128 112 144V170z" fill="#79629c" /><path d="M100 132V170" stroke="#d6b66f" strokeWidth="1" />
          <path d="M70 76H130M54 104H146" stroke="#d6b66f" strokeWidth="1" opacity=".8" />
        </symbol>

        <symbol id="ft-carriage" viewBox="0 0 120 84">
          <ellipse cx="60" cy="80" rx="52" ry="4" fill="rgba(80,50,110,.2)" />
          <path d="M18 50C16 26 34 14 60 14C86 14 104 26 102 50z" fill="#f3c8d7" stroke="url(#ft-gold)" strokeWidth="2.4" />
          <path d="M26 46C26 30 40 22 60 22C80 22 94 30 94 46z" fill="#fff9f0" />
          <path d="M44 24V46M76 24V46" stroke="#d6b66f" strokeWidth="1.4" />
          <path d="M16 50H104V62H16z" fill="#c9b7e8" stroke="url(#ft-gold)" strokeWidth="2" />
          <path d="M42 14Q60 -8 78 14z" fill="url(#ft-gold)" />
          <use href="#ft-crown" x="48" y="-12" width="24" height="15" />
          <path d="M104 56H116" stroke="url(#ft-gold)" strokeWidth="4" strokeLinecap="round" />
          <g><circle cx="34" cy="68" r="11" fill="#fff9f0" stroke="url(#ft-gold)" strokeWidth="2.6" /><circle cx="86" cy="68" r="12" fill="#fff9f0" stroke="url(#ft-gold)" strokeWidth="2.6" />
            <g stroke="#d6b66f" strokeWidth="1">{[0, 45, 90, 135].map((a) => <path key={a} d="M0 -10V10" transform={`translate(34 68) rotate(${a})`} />)}{[0, 45, 90, 135].map((a) => <path key={`b${a}`} d="M0 -11V11" transform={`translate(86 68) rotate(${a})`} />)}</g></g>
        </symbol>

        <symbol id="ft-fountain" viewBox="0 0 120 110">
          <ellipse cx="60" cy="100" rx="56" ry="8" fill="#c6ddf2" stroke="#bfb2d8" strokeWidth="1" />
          <path d="M8 96C8 86 112 86 112 96C112 106 8 106 8 96z" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth="1" />
          <rect x="54" y="52" width="12" height="40" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth=".8" />
          <path d="M28 54C28 46 92 46 92 54C92 62 28 62 28 54z" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth="1" />
          <rect x="56" y="30" width="8" height="22" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth=".8" />
          <path d="M44 32C44 26 76 26 76 32C76 38 44 38 44 32z" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth="1" />
          <g className="ft-water" stroke="#a9cdee" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".9"><path d="M60 28C60 6 40 6 36 40M60 28C60 6 80 6 84 40M60 28V8M52 50C40 58 34 60 30 70M68 50C80 58 86 60 90 70" /></g>
          <circle cx="60" cy="22" r="3" fill="url(#ft-gold)" />
        </symbol>
      </defs>
    </svg>
  );
}

const GARDEN = [[18, "#ft-rose"], [46, "#ft-wild"], [74, "#ft-peony"], [108, "#ft-rosel"], [140, "#ft-wild"], [172, "#ft-rosep"], [228, "#ft-rose"], [262, "#ft-wild"], [294, "#ft-peony"], [326, "#ft-rosel"], [358, "#ft-rosep"], [384, "#ft-wild"]];

// Pemandangan kastil di atas bukit, jalan menuju gerbang, kereta kencana, taman bunga.
export function FtScene({ className = "" }) {
  return (
    <svg className={`ft-scene ${className}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <g className="ft-stars">{[[40, 30, 6], [96, 60, 5], [150, 26, 7], [220, 48, 5], [270, 20, 6], [330, 54, 7], [372, 30, 5], [24, 90, 5], [352, 100, 5]].map(([x, y, s], i) => <use key={i} href="#ft-star" x={x - s} y={y - s} width={s * 2} height={s * 2} style={{ animationDelay: `${i * -0.9}s` }} />)}</g>
      <g className="ft-cl ft-cl1"><ellipse cx="60" cy="58" rx="50" ry="10" /><ellipse cx="86" cy="50" rx="30" ry="12" /></g>
      <g className="ft-cl ft-cl2"><ellipse cx="300" cy="40" rx="44" ry="9" /><ellipse cx="320" cy="34" rx="24" ry="10" /></g>
      <path className="ft-far" d="M-10 178Q60 140 130 170T280 160T420 176V300H-10z" />
      <use className="ft-castle" href="#ft-castle" x="104" y="62" width="192" height="173" />
      <path className="ft-hill" d="M-10 238Q90 196 200 224T420 214V300H-10z" />
      <path className="ft-road" d="M200 300C180 282 232 268 214 256C198 246 206 238 200 232" />
      <use href="#ft-carriage" x="212" y="246" width="50" height="35" />
      <use href="#ft-tree" x="-8" y="150" width="92" height="138" />
      <use href="#ft-tree" x="318" y="144" width="94" height="141" />
      <path className="ft-lawn" d="M-10 276Q100 258 200 278T420 266V300H-10z" />
      <g className="ft-fence">
        <g stroke="#a48ccc" strokeWidth="1.6" strokeLinecap="round">{[0, 12, 24, 36, 48, 60, 72, 84, 96].map((x) => <path key={x} d={`M${x + 4} 288V262`} />)}{[304, 316, 328, 340, 352, 364, 376, 388, 400].map((x) => <path key={x} d={`M${x - 4} 288V262`} />)}</g>
        <g fill="#d6b66f">{[0, 12, 24, 36, 48, 60, 72, 84, 96].map((x) => <path key={x} d={`M${x + 4} 258L${x + 7} 264H${x + 1}z`} />)}{[304, 316, 328, 340, 352, 364, 376, 388, 400].map((x) => <path key={x} d={`M${x - 4} 258L${x - 1} 264H${x - 7}z`} />)}</g>
        <path d="M0 270H104M296 270H400" stroke="#a48ccc" strokeWidth="1.4" />
        {[104, 296].map((x) => (
          <g key={x}><rect x={x - 8} y="248" width="16" height="44" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth=".8" /><rect x={x - 11} y="244" width="22" height="7" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth=".8" /><circle cx={x} cy="240" r="5" fill="url(#ft-gold)" /></g>
        ))}
      </g>
      <use className="ft-lan" href="#ft-lantern" x="84" y="218" width="16" height="37" />
      <use className="ft-lan" href="#ft-lantern" x="300" y="218" width="16" height="37" style={{ animationDelay: "-1.4s" }} />
      <g className="ft-garden">{GARDEN.map(([x, id], i) => <use key={i} href={id} x={x - 9} y={276 + (i % 3) * 5} width={18 + (i % 2) * 4} height={18 + (i % 2) * 4} />)}</g>
    </svg>
  );
}

export function FtDivider({ className = "" }) {
  return (
    <svg className={`ft-div ${className}`} viewBox="0 0 240 28" aria-hidden="true" focusable="false">
      <path d="M6 14C40 6 70 22 100 14M140 14C170 6 200 22 234 14" stroke="#d6b66f" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <use href="#ft-crown" x="106" y="3" width="28" height="18" />
      <use href="#ft-star" x="92" y="8" width="10" height="10" /><use href="#ft-star" x="138" y="8" width="10" height="10" />
    </svg>
  );
}

export function FtMono({ a, b, className = "" }) {
  return (
    <svg className={`ft-mono ${className}`} viewBox="0 0 120 124" role="img" aria-label={`Monogram ${a} dan ${b}`}>
      <use href="#ft-crown" x="40" y="0" width="40" height="25" />
      <circle cx="60" cy="72" r="40" fill="#fffaf0" stroke="url(#ft-gold)" strokeWidth="2" />
      <circle cx="60" cy="72" r="34" fill="none" stroke="#c9b7e8" strokeWidth=".9" strokeDasharray="2 3" />
      <use href="#ft-rose" x="12" y="92" width="22" height="22" /><use href="#ft-rosel" x="86" y="92" width="22" height="22" />
      <text x="60" y="82" textAnchor="middle" fontFamily="'Cinzel','Cormorant Garamond',serif" fontSize="25" fill="#79629c">{a}<tspan fill="#d6b66f" fontSize="15"> &amp; </tspan>{b}</text>
    </svg>
  );
}

export function FtGift({ className = "" }) {
  return (
    <svg className={`ft-gift ${className}`} viewBox="0 0 150 130" aria-hidden="true" focusable="false">
      <use href="#ft-crown" x="55" y="0" width="40" height="25" />
      <rect x="24" y="64" width="102" height="58" rx="4" fill="#f3c8d7" stroke="url(#ft-gold)" strokeWidth="2" />
      <rect x="16" y="50" width="118" height="20" rx="4" fill="#c9b7e8" stroke="url(#ft-gold)" strokeWidth="2" />
      <rect x="67" y="50" width="16" height="72" fill="#fff9f0" opacity=".9" />
      <path d="M75 50C58 22 30 24 38 38C44 48 62 50 75 50zM75 50C92 22 120 24 112 38C106 48 88 50 75 50z" fill="#fff9f0" stroke="#d6b66f" strokeWidth="1.4" />
      <circle cx="75" cy="48" r="6" fill="url(#ft-gold)" />
      <use href="#ft-rose" x="30" y="78" width="20" height="20" /><use href="#ft-wild" x="100" y="86" width="18" height="18" /><use href="#ft-peony" x="40" y="100" width="18" height="18" />
    </svg>
  );
}

export function FtCrown({ className = "" }) {
  return <svg className={`ft-crownart ${className}`} viewBox="0 0 60 38" aria-hidden="true" focusable="false"><use href="#ft-crown" width="60" height="38" /></svg>;
}

export function FtBloom({ kind = "rose", className = "", style }) {
  const id = { rose: "#ft-rose", peony: "#ft-peony", wild: "#ft-wild", rosel: "#ft-rosel", rosep: "#ft-rosep" }[kind] || "#ft-rose";
  return <svg className={`ft-bl ${className}`} style={style} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><use href={id} x="-12" y="-12" width="24" height="24" /></svg>;
}

export function FtBfly({ className = "", style }) {
  return <svg className={`ft-bf ${className}`} style={style} viewBox="-22 -16 44 32" aria-hidden="true" focusable="false"><use href="#ft-bfly" x="-22" y="-16" width="44" height="32" /></svg>;
}

export function FtCastleMini({ className = "" }) {
  return <svg className={`ft-castlemini ${className}`} viewBox="0 0 200 180" aria-hidden="true" focusable="false"><use href="#ft-castle" width="200" height="180" /></svg>;
}

export function FtFountain({ className = "" }) {
  return <svg className={`ft-fountainart ${className}`} viewBox="0 0 120 110" aria-hidden="true" focusable="false"><use href="#ft-fountain" width="120" height="110" /></svg>;
}

export function FtLantern({ className = "" }) {
  return <svg className={`ft-lanternart ${className}`} viewBox="0 0 30 70" aria-hidden="true" focusable="false"><use href="#ft-lantern" width="30" height="70" /></svg>;
}

// Tangga istana dengan karpet merah muda (dekorasi bagian acara).
export function FtSteps({ className = "" }) {
  return (
    <svg className={`ft-steps ${className}`} viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 14} y={30 + i * 12} width={360 - i * 28} height="14" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth=".8" />)}
      <path d="M176 30H224L252 90H148z" fill="#f3c8d7" stroke="#d99ab5" strokeWidth=".8" />
      <path d="M182 30L156 90M218 30L244 90" stroke="url(#ft-gold)" strokeWidth="2" />
      {[34, 366].map((x) => <g key={x}><rect x={x - 8} y="6" width="16" height="30" fill="url(#ft-stone)" stroke="#bfb2d8" strokeWidth=".8" /><circle cx={x} cy="4" r="5" fill="url(#ft-gold)" /></g>)}
    </svg>
  );
}

export function FtSparkles({ n = 12 }) {
  return (
    <div className="ft-sparks" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37 + 9) % 94}%`, top: `${(i * 53 + 7) % 86}%`, animationDelay: `${(i % 6) * -1.2}s`, animationDuration: `${4 + (i % 4)}s` }} />
      ))}
    </div>
  );
}

export function FtPetals({ n = 8 }) {
  return (
    <div className="ft-petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 27 + 5) % 95}%`, animationDelay: `${i * -2}s`, animationDuration: `${12 + (i % 5) * 2}s`, "--sz": `${10 + (i % 4) * 3}px`, "--dx": `${(i % 2 ? 1 : -1) * (28 + (i % 3) * 22)}px`, "--pc": i % 3 === 0 ? "#f3c8d7" : i % 3 === 1 ? "#c9b7e8" : "#f6d7c5" }} />
      ))}
    </div>
  );
}

export function FtIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "#b8964a", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2M12 3v1.6M12 20.4V22" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><path d="M9.6 9l1 1 1.4-2 1.4 2 1-1v2.4H9.6z" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M12 13l.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3z" /></svg>;
}
