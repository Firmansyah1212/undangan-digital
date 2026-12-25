// Ornamen orisinal tema Double Happiness Red (Chinese Royal Red & Gold), seluruhnya SVG buatan sendiri.
// <DhDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#dh-...">.

const rot = (n, step, off = 0) => Array.from({ length: n }, (_, i) => off + i * step);
const DOTS = (n, r, rr = 0.9) => rot(n, 360 / n).map((a) => <circle key={a} r={rr} cx={Math.sin((a * Math.PI) / 180) * r} cy={-Math.cos((a * Math.PI) / 180) * r} fill="#8c5f22" />);

export function DhDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dh-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7e6b0" /><stop offset=".4" stopColor="#dcb870" /><stop offset=".72" stopColor="#f2d896" /><stop offset="1" stopColor="#b98a3c" /></linearGradient>
        <radialGradient id="dh-goldr" cx="40%" cy="38%" r="70%"><stop offset="0" stopColor="#f9ebb9" /><stop offset=".6" stopColor="#dcb870" /><stop offset="1" stopColor="#b98a3c" /></radialGradient>
        <radialGradient id="dh-pet" cx=".5" cy=".12" r=".95"><stop offset="0" stopColor="#dd3b29" /><stop offset=".55" stopColor="#b5241a" /><stop offset="1" stopColor="#7f130d" /></radialGradient>
        <radialGradient id="dh-pet2" cx=".5" cy=".1" r=".95"><stop offset="0" stopColor="#e84b34" /><stop offset=".6" stopColor="#c52c1f" /><stop offset="1" stopColor="#8d1711" /></radialGradient>
        <linearGradient id="dh-leafg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7e1510" /><stop offset=".6" stopColor="#b52419" /><stop offset="1" stopColor="#d33b2b" /></linearGradient>
        <linearGradient id="dh-envg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d83a29" /><stop offset="1" stopColor="#9a1a12" /></linearGradient>

        {/* peony kertas bersepuh emas */}
        <symbol id="dh-peony" viewBox="-50 -50 100 100">
          {rot(8, 45).map((r) => <ellipse key={`a${r}`} transform={`rotate(${r})`} cx="0" cy="-31" rx="16.5" ry="19" fill="url(#dh-pet)" stroke="#e0bd75" strokeWidth=".9" />)}
          {rot(8, 45, 22.5).map((r) => <ellipse key={`b${r}`} transform={`rotate(${r})`} cx="0" cy="-22" rx="13" ry="15" fill="url(#dh-pet2)" stroke="#e0bd75" strokeWidth=".85" />)}
          {rot(6, 60, 10).map((r) => <ellipse key={`c${r}`} transform={`rotate(${r})`} cx="0" cy="-13" rx="9.5" ry="11" fill="url(#dh-pet)" stroke="#e0bd75" strokeWidth=".8" />)}
          <circle r="10.5" fill="url(#dh-goldr)" stroke="#b98a3c" strokeWidth=".6" />
          {DOTS(14, 7.2)}<circle r="3.2" fill="#f3dc9a" stroke="#b98a3c" strokeWidth=".5" />
        </symbol>

        {/* krisan: banyak kelopak tipis */}
        <symbol id="dh-chrys" viewBox="-40 -40 80 80">
          {rot(24, 15).map((r) => <path key={`o${r}`} transform={`rotate(${r})`} d="M0 -5C-3 -14 -3 -26 0 -36C3 -26 3 -14 0 -5z" fill="url(#dh-pet)" stroke="#e0bd75" strokeWidth=".55" />)}
          {rot(16, 22.5, 11).map((r) => <path key={`i${r}`} transform={`rotate(${r})`} d="M0 -4C-2.4 -10 -2.4 -19 0 -26C2.4 -19 2.4 -10 0 -4z" fill="url(#dh-pet2)" stroke="#e0bd75" strokeWidth=".5" />)}
          <circle r="7" fill="url(#dh-goldr)" stroke="#b98a3c" strokeWidth=".5" />{DOTS(10, 4.4, .7)}
        </symbol>

        <symbol id="dh-plum" viewBox="-20 -20 40 40">
          {rot(5, 72).map((r) => <circle key={r} transform={`rotate(${r})`} cx="0" cy="-10.5" r="8.6" fill="url(#dh-pet2)" stroke="#e0bd75" strokeWidth=".8" />)}
          <circle r="5" fill="url(#dh-goldr)" stroke="#b98a3c" strokeWidth=".4" /><circle r="1.6" fill="#8c5f22" />
        </symbol>

        <symbol id="dh-plumg" viewBox="-20 -20 40 40">
          {rot(5, 72).map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -4C-9 -9 -8 -19 0 -19C8 -19 9 -9 0 -4z" fill="url(#dh-gold)" stroke="#a97a30" strokeWidth=".6" />)}
          <circle r="3" fill="#b32016" /><circle r="1" fill="#f3dc9a" />
        </symbol>

        <symbol id="dh-leaf" viewBox="0 -14 64 28">
          <path d="M0 0C14 -15 46 -15 64 0C46 15 14 15 0 0z" fill="url(#dh-leafg)" stroke="#dcb870" strokeWidth=".9" />
          <path d="M2 0H60" stroke="#dcb870" strokeWidth=".9" />
          <g stroke="#dcb870" strokeWidth=".5" opacity=".8" fill="none"><path d="M14 0L22 -7M14 0L22 7M26 0L34 -8M26 0L34 8M38 0L46 -6M38 0L46 6" /></g>
        </symbol>

        <symbol id="dh-spark" viewBox="-10 -10 20 20"><path d="M0 -10C1 -3 3 -1 10 0C3 1 1 3 0 10C-1 3 -3 1 -10 0C-3 -1 -1 -3 0 -10z" fill="url(#dh-gold)" /></symbol>

        {/* awan/ombak seigaiha emas */}
        <symbol id="dh-wave" viewBox="0 0 120 62">
          {[[28, 62], [92, 62]].map(([x, y]) => <g key={x} fill="none" stroke="url(#dh-gold)" strokeWidth="3.2">{[28, 21, 14, 7].map((r) => <path key={r} d={`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}`} />)}</g>)}
          <circle cx="60" cy="36" r="29" fill="#9b1c14" />
          <g fill="none" stroke="url(#dh-gold)" strokeWidth="3.2">{[28, 21, 14, 7].map((r) => <path key={r} d={`M${60 - r} 36A${r} ${r} 0 0 1 ${60 + r} 36`} />)}</g>
        </symbol>

        {/* sudut bingkai: motif huiwen (meander) */}
        <symbol id="dh-fret" viewBox="0 0 100 100">
          <g fill="none" stroke="url(#dh-gold)" strokeWidth="4" strokeLinecap="square">
            <path d="M14 14H62V62H28V28H48V48H38" />
            <path d="M62 14H92M14 62V92" />
            <path d="M2 100V2H100" strokeWidth="2.4" />
            <path d="M70 62H92V84M62 70V92H84" strokeWidth="3" />
          </g>
        </symbol>

        {/* 囍 (double happiness), digambar blok */}
        <symbol id="dh-xi" viewBox="0 0 92 72">
          {[0, 50].map((o) => (
            <g key={o} fill="url(#dh-gold)">
              <rect x={o + 10} y="0" width="22" height="7" /><rect x={o + 18} y="0" width="7" height="22" /><rect x={o + 2} y="14" width="38" height="7" />
              <rect x={o + 5} y="24" width="32" height="6" />
              <path fillRule="evenodd" d="M11 32H31V44H11zM17 37V40H25V37z" transform={`translate(${o} 0)`} />
              <rect x={o + 2} y="45" width="38" height="6" />
              <path fillRule="evenodd" d="M6 53H36V71H6zM12 58V65H30V58z" transform={`translate(${o} 0)`} />
            </g>
          ))}
        </symbol>
      </defs>
    </svg>
  );
}

const Leaf = ({ x, y, a, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><use href="#dh-leaf" x="0" y="-14" width="64" height="28" /></g>
);
const Stem = ({ d, ex, ey }) => (
  <g><path d={d} stroke="url(#dh-gold)" strokeWidth="1.1" fill="none" strokeLinecap="round" /><circle cx={ex} cy={ey} r="2.4" fill="url(#dh-gold)" /></g>
);
const Bloom = ({ id, x, y, s }) => <use href={`#dh-${id}`} x={x - s / 2} y={y - s / 2} width={s} height={s} />;

// Rangkaian bunga atas/bawah (peony besar di tengah, krisan di kedua sisi).
export function DhTop({ className = "" }) {
  return (
    <svg className={`dh-top ${className}`} viewBox="0 0 360 150" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
      <Leaf x={120} y={86} a={160} s={1.05} /><Leaf x={240} y={86} a={20} s={1.05} /><Leaf x={134} y={112} a={125} /><Leaf x={226} y={112} a={55} /><Leaf x={88} y={56} a={196} s={.9} /><Leaf x={272} y={56} a={-16} s={.9} />
      <Stem d="M132 96C110 128 78 140 44 134" ex={44} ey={134} /><Stem d="M228 96C250 128 282 140 316 134" ex={316} ey={134} />
      <Stem d="M96 64C70 66 50 74 30 70" ex={30} ey={70} /><Stem d="M264 64C290 66 310 74 330 70" ex={330} ey={70} />
      <Bloom id="chrys" x={96} y={66} s={78} /><Bloom id="chrys" x={264} y={66} s={78} />
      <Bloom id="peony" x={180} y={42} s={132} />
      <Bloom id="plum" x={36} y={104} s={28} /><Bloom id="plum" x={324} y={104} s={28} /><Bloom id="plum" x={142} y={122} s={24} /><Bloom id="plum" x={218} y={122} s={24} />
      <Bloom id="plumg" x={16} y={56} s={18} /><Bloom id="plumg" x={344} y={56} s={18} /><Bloom id="plumg" x={62} y={128} s={16} /><Bloom id="plumg" x={298} y={128} s={16} /><Bloom id="plumg" x={178} y={132} s={16} />
    </svg>
  );
}

// Rangkaian bunga samping (sisi kiri; sisi kanan dicerminkan lewat CSS).
export function DhSide({ className = "" }) {
  return (
    <svg className={`dh-side ${className}`} viewBox="0 0 160 300" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
      <Leaf x={92} y={30} a={-40} s={.95} /><Leaf x={118} y={150} a={-8} s={1.1} /><Leaf x={96} y={268} a={34} s={.95} /><Leaf x={100} y={100} a={-24} s={.8} /><Leaf x={100} y={202} a={24} s={.8} />
      <Stem d="M104 150C128 138 146 146 158 138" ex={158} ey={138} /><Stem d="M110 70C130 62 140 44 156 40" ex={156} ey={40} /><Stem d="M110 232C130 240 140 256 156 260" ex={156} ey={260} />
      <Bloom id="chrys" x={112} y={60} s={82} /><Bloom id="chrys" x={106} y={242} s={78} />
      <Bloom id="peony" x={52} y={150} s={128} />
      <Bloom id="plum" x={138} y={112} s={28} /><Bloom id="plum" x={22} y={62} s={24} /><Bloom id="plum" x={136} y={196} s={26} /><Bloom id="plum" x={26} y={252} s={22} />
      <Bloom id="plumg" x={148} y={18} s={16} /><Bloom id="plumg" x={14} y={118} s={14} /><Bloom id="plumg" x={44} y={222} s={16} /><Bloom id="plumg" x={150} y={282} s={16} />
    </svg>
  );
}

export function DhFrame({ className = "" }) {
  return (
    <div className={`dh-frame ${className}`} aria-hidden="true">
      {["tl", "tr", "bl", "br"].map((c) => <svg key={c} className={`dh-fr ${c}`} viewBox="0 0 100 100"><use href="#dh-fret" width="100" height="100" /></svg>)}
    </div>
  );
}

export function DhWaves({ className = "" }) {
  return <svg className={`dh-waves ${className}`} viewBox="0 0 120 62" aria-hidden="true" focusable="false"><use href="#dh-wave" width="120" height="62" /></svg>;
}

export function DhXi({ className = "" }) {
  return <svg className={`dh-xi ${className}`} viewBox="0 0 92 72" role="img" aria-label="Double Happiness"><use href="#dh-xi" width="92" height="72" /></svg>;
}

export function DhSpark({ className = "", style }) {
  return <svg className={`dh-spark ${className}`} style={style} viewBox="-10 -10 20 20" aria-hidden="true" focusable="false"><use href="#dh-spark" x="-10" y="-10" width="20" height="20" /></svg>;
}

export function DhBloom({ kind = "plum", className = "", style }) {
  return <svg className={`dh-bl ${className}`} style={style} viewBox="-20 -20 40 40" aria-hidden="true" focusable="false"><use href={`#dh-${kind}`} x="-20" y="-20" width="40" height="40" /></svg>;
}

export function DhDivider({ className = "" }) {
  return (
    <svg className={`dh-div ${className}`} viewBox="0 0 240 28" aria-hidden="true" focusable="false">
      <path d="M8 14H98M142 14H232" stroke="url(#dh-gold)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M92 14L98 10L104 14L98 18zM136 14L142 10L148 14L142 18z" fill="url(#dh-gold)" />
      <use href="#dh-plumg" x="108" y="2" width="24" height="24" />
    </svg>
  );
}

// Angpao (amplop merah) untuk bagian hadiah.
export function DhGift({ className = "" }) {
  return (
    <svg className={`dh-angpao ${className}`} viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <rect x="10" y="8" width="100" height="134" rx="8" fill="url(#dh-envg)" stroke="url(#dh-gold)" strokeWidth="2.4" />
      <path d="M10 14L60 70L110 14" fill="#8d1711" stroke="url(#dh-gold)" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="18" y="16" width="84" height="118" rx="5" fill="none" stroke="#e0bd75" strokeWidth=".8" strokeDasharray="2 3" />
      <circle cx="60" cy="74" r="19" fill="url(#dh-goldr)" stroke="#fff3c4" strokeWidth="1.2" />
      <use href="#dh-xi" x="44" y="62" width="32" height="25" />
      <use href="#dh-plumg" x="14" y="112" width="22" height="22" /><use href="#dh-plumg" x="84" y="112" width="22" height="22" />
    </svg>
  );
}

export function DhIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "#b98a3c", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="1.5" /><path d="M4 10h16M9 3v4M15 3v4M10 14h4v3h-4z" /></svg>;
}

export function DhSparkles({ n = 12 }) {
  return (
    <div className="dh-sparks" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37 + 9) % 94}%`, top: `${(i * 53 + 7) % 86}%`, animationDelay: `${(i % 6) * -1.2}s`, animationDuration: `${4 + (i % 4)}s` }} />
      ))}
    </div>
  );
}

export function DhPetals({ n = 8 }) {
  return (
    <div className="dh-petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 27 + 5) % 95}%`, animationDelay: `${i * -2}s`, animationDuration: `${12 + (i % 5) * 2}s`, "--sz": `${9 + (i % 4) * 3}px`, "--dx": `${(i % 2 ? 1 : -1) * (24 + (i % 3) * 20)}px`, "--pc": i % 3 === 0 ? "#d33b2b" : i % 3 === 1 ? "#e8c878" : "#b52419" }} />
      ))}
    </div>
  );
}
