// Ornamen orisinal tema Masquerade Noir (Glam Masquerade Wedding): topeng hitam berkilau dengan mahkota filigree emas,
// dahlia hitam, mawar blush, daun emas, bulu hitam, dan untaian manik. Seluruhnya SVG buatan sendiri.
// <MqDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#mq-...">.

const rot = (n, step, off = 0) => Array.from({ length: n }, (_, i) => off + i * step);
const rnd = (i) => { const s = Math.sin(i * 78.233 + 11.7) * 43758.5453; return s - Math.floor(s); };

const MASK = "M42 118C42 94 74 84 112 94C142 101 162 112 180 112C198 112 218 101 248 94C286 84 318 94 318 118C318 144 288 166 250 166C218 166 202 146 180 146C158 146 142 166 110 166C72 166 42 144 42 118z";
const EYE = "M80 118C92 108 128 110 150 124C140 140 100 146 82 134C75 129 75 122 80 118z";

export function MqDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mq-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e2b2" /><stop offset=".35" stopColor="#d6a966" /><stop offset=".65" stopColor="#f0d49c" /><stop offset="1" stopColor="#9a6d34" /></linearGradient>
        <linearGradient id="mq-goldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e2b2" /><stop offset=".5" stopColor="#d1a463" /><stop offset="1" stopColor="#94662f" /></linearGradient>
        <linearGradient id="mq-blk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a3336" /><stop offset=".5" stopColor="#151112" /><stop offset="1" stopColor="#050304" /></linearGradient>
        <linearGradient id="mq-petb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#070405" /><stop offset=".6" stopColor="#1c1618" /><stop offset="1" stopColor="#4a4144" /></linearGradient>
        <radialGradient id="mq-pink" cx="42%" cy="38%" r="68%"><stop offset="0" stopColor="#fde7e5" /><stop offset=".5" stopColor="#f2b3ba" /><stop offset="1" stopColor="#cc7a89" /></radialGradient>
        <radialGradient id="mq-pink2" cx="50%" cy="30%" r="80%"><stop offset="0" stopColor="#f9cdd0" /><stop offset="1" stopColor="#d88b98" /></radialGradient>
        <radialGradient id="mq-rg" cx="40%" cy="36%" r="70%"><stop offset="0" stopColor="#fbe0c4" /><stop offset=".6" stopColor="#e1a070" /><stop offset="1" stopColor="#a8683c" /></radialGradient>
        <linearGradient id="mq-gemg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#ffe3d8" /><stop offset="1" stopColor="#e79aa4" /></linearGradient>
        <clipPath id="mq-maskclip"><path d={MASK} /></clipPath>

        {/* mawar blush */}
        <symbol id="mq-rose" viewBox="-30 -30 60 60">
          {rot(7, 360 / 7).map((r) => <ellipse key={`a${r}`} transform={`rotate(${r})`} cx="0" cy="-16" rx="11.5" ry="13" fill="url(#mq-pink)" stroke="#d98d99" strokeWidth=".6" />)}
          {rot(6, 60, 20).map((r) => <ellipse key={`b${r}`} transform={`rotate(${r})`} cx="0" cy="-10" rx="8.6" ry="9.6" fill="url(#mq-pink2)" stroke="#d98d99" strokeWidth=".6" />)}
          {rot(5, 72, 8).map((r) => <ellipse key={`c${r}`} transform={`rotate(${r})`} cx="0" cy="-5.4" rx="5.6" ry="6.2" fill="#f9cfd2" stroke="#d98d99" strokeWidth=".5" />)}
          <path d="M-3 0C-3 -4 3 -4 3 0C3 3.2 -2.4 3.4 -2.4 .2" fill="none" stroke="#c46e7d" strokeWidth=".8" />
          <path d="M-20 8C-14 18 6 22 18 12" stroke="#fff6f4" strokeWidth="1" fill="none" opacity=".7" strokeLinecap="round" />
        </symbol>

        {/* dahlia hitam */}
        <symbol id="mq-dahlia" viewBox="-40 -40 80 80">
          {rot(16, 22.5).map((r) => <path key={`o${r}`} transform={`rotate(${r})`} d="M0 -7C-8 -16 -7 -29 0 -38C7 -29 8 -16 0 -7z" fill="url(#mq-petb)" stroke="#6d6467" strokeWidth=".6" />)}
          {rot(12, 30, 15).map((r) => <path key={`m${r}`} transform={`rotate(${r})`} d="M0 -5C-6 -12 -5 -22 0 -29C5 -22 6 -12 0 -5z" fill="url(#mq-petb)" stroke="#7a7174" strokeWidth=".55" />)}
          {rot(9, 40, 8).map((r) => <path key={`i${r}`} transform={`rotate(${r})`} d="M0 -3C-4 -8 -3.6 -15 0 -20C3.6 -15 4 -8 0 -3z" fill="url(#mq-petb)" stroke="#8a8083" strokeWidth=".5" />)}
          <circle r="7.4" fill="url(#mq-rg)" stroke="url(#mq-gold)" strokeWidth="1.2" />
          {rot(10, 36).map((r) => <circle key={r} cx={Math.sin((r * Math.PI) / 180) * 5.2} cy={-Math.cos((r * Math.PI) / 180) * 5.2} r=".8" fill="#fff0d6" />)}
          <circle r="2.2" fill="url(#mq-gemg)" />
        </symbol>

        <symbol id="mq-leafg" viewBox="0 -10 46 20">
          <path d="M0 0C10 -11 32 -11 46 0C32 11 10 11 0 0z" fill="url(#mq-gold)" stroke="#9a6d34" strokeWidth=".6" />
          <path d="M2 0H42" stroke="#8a5c26" strokeWidth=".8" />
          <g stroke="#8a5c26" strokeWidth=".5" opacity=".7" fill="none"><path d="M10 0L18 -6M10 0L18 6M20 0L28 -6.4M20 0L28 6.4M30 0L37 -4.4M30 0L37 4.4" /></g>
        </symbol>

        <symbol id="mq-leafs" viewBox="0 -10 46 20">
          <path d="M0 0C10 -11 32 -11 46 0C32 11 10 11 0 0z" fill="none" stroke="url(#mq-gold)" strokeWidth="1.4" />
          <path d="M2 0H42" stroke="url(#mq-gold)" strokeWidth="1" />
          <g stroke="url(#mq-gold)" strokeWidth=".8" fill="none"><path d="M8 0L16 -6M8 0L16 6M18 0L26 -6.4M18 0L26 6.4M28 0L35 -4.4M28 0L35 4.4" /></g>
        </symbol>

        <symbol id="mq-leafb" viewBox="0 -10 46 20">
          <path d="M0 0C10 -11 32 -11 46 0C32 11 10 11 0 0z" fill="url(#mq-blk)" stroke="#6d6467" strokeWidth=".6" />
          <path d="M2 0H42" stroke="#8a8083" strokeWidth=".7" />
          <path d="M10 -3C18 -8 30 -8 38 -2" stroke="#fff" strokeOpacity=".25" strokeWidth="1" fill="none" />
        </symbol>

        <symbol id="mq-feather" viewBox="0 -12 64 24">
          <path d="M0 0C14 -14 46 -14 64 0C46 14 14 14 0 0z" fill="url(#mq-blk)" stroke="#5d5558" strokeWidth=".6" />
          <path d="M2 0H60" stroke="#9a9093" strokeWidth=".8" />
          <g stroke="#7a7174" strokeWidth=".6" fill="none">{rot(10, 5.6, 6).map((x) => <g key={x}><path d={`M${x} 0L${x + 6} -${9 - Math.abs(x - 32) / 5}`} /><path d={`M${x} 0L${x + 6} ${9 - Math.abs(x - 32) / 5}`} /></g>)}</g>
        </symbol>

        <symbol id="mq-gem" viewBox="-9 -12 18 24">
          <path d="M0 -11L8 0L0 11L-8 0z" fill="url(#mq-gemg)" stroke="url(#mq-gold)" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M-8 0H8M0 -11V11M-4 -5.5L4 5.5M4 -5.5L-4 5.5" stroke="#fff" strokeOpacity=".7" strokeWidth=".5" fill="none" />
        </symbol>

        <symbol id="mq-spark" viewBox="-10 -10 20 20"><path d="M0 -10C1 -3 3 -1 10 0C3 1 1 3 0 10C-1 3 -3 1 -10 0C-3 -1 -1 -3 0 -10z" fill="url(#mq-gold)" /></symbol>

        {/* topeng dengan mahkota filigree */}
        <symbol id="mq-maskart" viewBox="0 0 360 200">
          <g fill="none" stroke="url(#mq-gold)" strokeLinecap="round" strokeLinejoin="round">
            {[false, true].map((m) => (
              <g key={String(m)} transform={m ? "translate(360 0) scale(-1 1)" : undefined} strokeWidth="4.2">
                <path d="M164 70C140 70 122 58 128 44C132 34 146 36 144 46C143 52 136 52 136 48" />
                <path d="M156 98C128 98 106 84 112 66C116 54 132 56 130 66C129 72 121 72 122 67" />
                <path d="M126 106C96 106 72 94 74 74C76 60 92 62 92 72" />
                <path d="M110 92C86 84 74 66 84 50C90 42 100 46 98 54" strokeWidth="3.2" />
                <path d="M148 62C150 48 160 40 168 44M140 82C136 70 144 62 152 66" strokeWidth="2.8" />
                <g fill="url(#mq-gold)" stroke="none"><circle cx="146" cy="52" r="2.4" /><circle cx="124" cy="70" r="2.4" /><circle cx="94" cy="68" r="2.4" /><circle cx="86" cy="48" r="2.2" /><circle cx="116" cy="50" r="2" /></g>
              </g>
            ))}
            <path d="M180 112C166 92 152 78 168 58C176 48 180 40 180 28C180 40 184 48 192 58C208 78 194 92 180 112z" strokeWidth="4.4" fill="rgba(214,169,102,.38)" />
            <path d="M180 28L175 14M180 28L185 14M180 28V10" strokeWidth="2.6" />
          </g>
          <path d={MASK} fill="url(#mq-blk)" />
          <g clipPath="url(#mq-maskclip)">
            {Array.from({ length: 150 }, (_, i) => <circle key={i} cx={44 + rnd(i) * 274} cy={86 + rnd(i + 200) * 80} r={0.4 + rnd(i + 400) * 1.1} fill={i % 4 === 0 ? "#f0d49c" : "#ffffff"} opacity={0.25 + rnd(i + 600) * 0.7} />)}
            <path d="M60 100C100 90 150 104 180 112C210 104 260 90 300 100" stroke="#fff" strokeOpacity=".16" strokeWidth="6" fill="none" />
          </g>
          <path d={MASK} fill="none" stroke="url(#mq-gold)" strokeWidth="2.2" />
          <path d={MASK} fill="none" stroke="url(#mq-gold)" strokeWidth="3.6" strokeDasharray="0.1 5.2" strokeLinecap="round" transform="translate(180 126) scale(.97) translate(-180 -126)" />
          <g fill="#fbf7ef" stroke="url(#mq-gold)" strokeWidth="2.2"><path d={EYE} /><path d={EYE} transform="translate(360 0) scale(-1 1)" /></g>
          <use href="#mq-gem" x="171" y="86" width="18" height="24" />
          <use href="#mq-gem" x="174" y="120" width="12" height="16" />
          <g fill="url(#mq-gold)"><circle cx="150" cy="104" r="2" /><circle cx="210" cy="104" r="2" /><circle cx="140" cy="154" r="1.8" /><circle cx="220" cy="154" r="1.8" /></g>
          {/* rantai manik menggantung dari mahkota */}
          {[[96, 112, 28], [84, 118, 40], [264, 112, 28], [276, 118, 40]].map(([x, y, l], i) => (
            <g key={i}><path d={`M${x} ${y}V${y + l}`} stroke="url(#mq-gold)" strokeWidth=".9" />{Array.from({ length: Math.floor(l / 8) }, (_, k) => <circle key={k} cx={x} cy={y + 6 + k * 8} r={k % 2 ? 1.6 : 2.2} fill={k % 2 ? "#151112" : "url(#mq-gold)"} />)}</g>
          ))}
        </symbol>
      </defs>
    </svg>
  );
}

const Leaf = ({ id = "leafg", x, y, a, s = 1, w = 46, h = 20 }) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><use href={`#mq-${id}`} x="0" y={-h / 2} width={w} height={h} /></g>;
const Feather = ({ x, y, a, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><use href="#mq-feather" x="0" y="-12" width="64" height="24" /></g>;
const Bloom = ({ id, x, y, s }) => <use href={`#mq-${id}`} x={x - s / 2} y={y - s / 2} width={s} height={s} />;
const Beads = ({ x, y, dx, dy, n, k = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={x + dx * i} cy={y + dy * i} r={i % 3 === 2 ? 1.5 : 2.1} fill={(i + k) % 3 === 0 ? "#151112" : "url(#mq-gold)"} />)}</g>
);

export function MqMask({ className = "" }) {
  return (
    <svg className={`mq-mask ${className}`} viewBox="0 0 360 200" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
      {/* bunga di belakang topeng */}
      <Leaf id="leafb" x={30} y={70} a={-30} s={1.3} /><Leaf id="leafg" x={20} y={96} a={20} s={1.2} /><Leaf id="leafb" x={330} y={70} a={210} s={1.3} /><Leaf id="leafg" x={340} y={96} a={160} s={1.2} />
      <Feather x={34} y={118} a={110} s={.9} /><Feather x={326} y={118} a={70} s={.9} />
      <Bloom id="rose" x={20} y={18} s={72} /><Bloom id="rose" x={340} y={18} s={72} />
      <Bloom id="rose" x={52} y={78} s={40} /><Bloom id="rose" x={308} y={78} s={40} />
      <use href="#mq-maskart" x="0" y="0" width="360" height="200" />
      <Bloom id="dahlia" x={74} y={110} s={82} /><Bloom id="dahlia" x={286} y={110} s={82} />
      <Leaf id="leafg" x={96} y={132} a={60} s={.8} /><Leaf id="leafg" x={264} y={132} a={120} s={.8} />
      <use href="#mq-spark" x="116" y="30" width="12" height="12" /><use href="#mq-spark" x="236" y="38" width="9" height="9" /><use href="#mq-spark" x="196" y="170" width="8" height="8" />
    </svg>
  );
}

// untaian manik menggantung di sisi kartu (kiri; kanan dicerminkan lewat CSS)
export function MqStrand({ className = "" }) {
  const strands = [
    { x0: 14, amp: 5, len: 250, ph: 0, k: 0 }, { x0: 26, amp: 7, len: 196, ph: 1.6, k: 1 }, { x0: 38, amp: 5, len: 140, ph: 3.1, k: 2 }, { x0: 8, amp: 4, len: 120, ph: 2.2, k: 1 },
  ];
  return (
    <svg className={`mq-strand ${className}`} viewBox="0 0 56 300" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">
      {strands.map((s, si) => (
        <g key={si}>
          {Array.from({ length: Math.floor(s.len / 8.4) }, (_, i) => {
            const y = 6 + i * 8.4;
            const x = s.x0 + Math.sin(y / 26 + s.ph) * s.amp;
            const gold = (i + s.k) % 3 !== 0;
            return <circle key={i} cx={x} cy={y} r={gold ? 2.3 : 2} fill={gold ? "url(#mq-gold)" : "#151112"} stroke={gold ? "#9a6d34" : "#6d6467"} strokeWidth=".3" />;
          })}
          {(() => { const y = 8 + s.len; const x = s.x0 + Math.sin(y / 26 + s.ph) * s.amp; return <g><path d={`M${x} ${y}C${x - 5} ${y + 9} ${x - 4} ${y + 16} ${x} ${y + 18}C${x + 4} ${y + 16} ${x + 5} ${y + 9} ${x} ${y}z`} fill="url(#mq-blk)" stroke="#9a6d34" strokeWidth=".6" /><circle cx={x} cy={y} r="2.2" fill="url(#mq-gold)" /></g>; })()}
        </g>
      ))}
    </svg>
  );
}

// rangkaian bunga bawah: mawar blush, dahlia hitam, daun emas, bulu hitam
export function MqBottom({ className = "" }) {
  return (
    <svg className={`mq-bottom ${className}`} viewBox="0 0 360 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <Leaf id="leafg" x={4} y={74} a={-66} s={1.5} /><Leaf id="leafs" x={30} y={78} a={-50} s={1.4} /><Leaf id="leafg" x={50} y={80} a={-28} s={1.3} /><Leaf id="leafs" x={14} y={94} a={-78} s={1.3} />
      <Leaf id="leafg" x={356} y={74} a={246} s={1.5} /><Leaf id="leafs" x={330} y={78} a={230} s={1.4} /><Leaf id="leafg" x={310} y={80} a={208} s={1.3} /><Leaf id="leafs" x={346} y={94} a={258} s={1.3} />
      <Feather x={30} y={128} a={-34} s={1.15} /><Feather x={92} y={140} a={-12} s={1.1} /><Feather x={330} y={128} a={214} s={1.15} /><Feather x={268} y={140} a={192} s={1.1} />
      <Leaf id="leafb" x={80} y={100} a={-40} s={1.1} /><Leaf id="leafb" x={280} y={100} a={220} s={1.1} />
      <Beads x={4} y={50} dx={5.4} dy={5.8} n={9} /><Beads x={356} y={50} dx={-5.4} dy={5.8} n={9} k={1} />
      <Bloom id="rose" x={68} y={104} s={76} /><Bloom id="dahlia" x={122} y={126} s={58} /><Bloom id="rose" x={22} y={126} s={50} />
      <Bloom id="rose" x={298} y={112} s={70} /><Bloom id="dahlia" x={342} y={96} s={56} /><Bloom id="rose" x={246} y={134} s={44} />
      <use href="#mq-gem" x="146" y="112" width="9" height="12" /><use href="#mq-gem" x="212" y="126" width="9" height="12" />
    </svg>
  );
}

// sudut bunga untuk bagian dalam (kiri-atas; dicerminkan lewat CSS)
export function MqCorner({ className = "" }) {
  return (
    <svg className={`mq-corner ${className}`} viewBox="0 0 170 150" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">
      <Leaf id="leafg" x={4} y={86} a={64} s={1.5} /><Leaf id="leafs" x={14} y={104} a={74} s={1.3} /><Leaf id="leafg" x={84} y={12} a={8} s={1.4} /><Leaf id="leafs" x={100} y={24} a={20} s={1.2} />
      <Feather x={8} y={56} a={64} s={1.1} /><Feather x={64} y={8} a={20} s={1.0} />
      <Beads x={4} y={4} dx={5.6} dy={8.6} n={10} /><Beads x={10} y={4} dx={9} dy={4.4} n={13} k={1} />
      <Bloom id="rose" x={44} y={44} s={78} /><Bloom id="dahlia" x={104} y={40} s={52} /><Bloom id="rose" x={36} y={104} s={44} />
      <use href="#mq-gem" x="86" y="70" width="9" height="12" />
    </svg>
  );
}

export function MqFrame({ className = "" }) {
  return <div className={`mq-frame ${className}`} aria-hidden="true" />;
}

export function MqBloom({ kind = "rose", className = "", style }) {
  return <svg className={`mq-bl ${className}`} style={style} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><use href={`#mq-${kind}`} x="-12" y="-12" width="24" height="24" /></svg>;
}

export function MqSprig({ className = "" }) {
  return (
    <svg className={`mq-sprig ${className}`} viewBox="0 0 70 50" aria-hidden="true" focusable="false">
      <Leaf id="leafg" x={4} y={40} a={-40} s={.9} /><Leaf id="leafb" x={14} y={44} a={-14} s={.8} /><Leaf id="leafs" x={30} y={36} a={-62} s={.7} />
      <Bloom id="rose" x={38} y={30} s={26} /><use href="#mq-gem" x="52" y="14" width="8" height="11" />
    </svg>
  );
}

export function MqDivider({ className = "" }) {
  return (
    <svg className={`mq-div ${className}`} viewBox="0 0 240 28" aria-hidden="true" focusable="false">
      <path d="M8 14H98M142 14H232" stroke="url(#mq-gold)" strokeWidth="1.2" strokeLinecap="round" />
      <g fill="url(#mq-gold)"><circle cx="96" cy="14" r="1.8" /><circle cx="144" cy="14" r="1.8" /><circle cx="88" cy="14" r="1.2" /><circle cx="152" cy="14" r="1.2" /></g>
      <use href="#mq-gem" x="110" y="1" width="20" height="26" />
    </svg>
  );
}

export function MqMini({ className = "" }) {
  return <svg className={`mq-mini ${className}`} viewBox="0 0 360 200" aria-hidden="true" focusable="false"><use href="#mq-maskart" x="0" y="0" width="360" height="200" /></svg>;
}

export function MqGift({ className = "" }) {
  return (
    <svg className={`mq-giftart ${className}`} viewBox="0 0 150 130" aria-hidden="true" focusable="false">
      <rect x="22" y="62" width="106" height="60" rx="3" fill="url(#mq-blk)" stroke="url(#mq-gold)" strokeWidth="2" />
      <rect x="14" y="46" width="122" height="22" rx="3" fill="url(#mq-blk)" stroke="url(#mq-gold)" strokeWidth="2" />
      <rect x="68" y="46" width="14" height="76" fill="url(#mq-gold)" opacity=".92" />
      <path d="M75 46C58 22 32 26 40 40C46 48 62 48 75 46zM75 46C92 22 118 26 110 40C104 48 88 48 75 46z" fill="none" stroke="url(#mq-gold)" strokeWidth="2.4" />
      <use href="#mq-leafg" x="84" y="26" width="34" height="15" transform="rotate(-24 100 33)" /><use href="#mq-leafg" x="32" y="28" width="34" height="15" transform="rotate(204 49 35)" />
      <use href="#mq-rose" x="53" y="22" width="44" height="44" />
    </svg>
  );
}

export function MqIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "#b88445", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M12 13l2 2.6-2 2.6-2-2.6z" /></svg>;
}

export function MqGlitter({ n = 12 }) {
  return (
    <div className="mq-glitter" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 9) % 94}%`, top: `${(i * 53 + 7) % 86}%`, animationDelay: `${(i % 6) * -1.1}s`, animationDuration: `${3.5 + (i % 4)}s` }} />)}
    </div>
  );
}

export function MqPetals({ n = 8 }) {
  return (
    <div className="mq-petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 27 + 5) % 95}%`, animationDelay: `${i * -2}s`, animationDuration: `${13 + (i % 5) * 2}s`, "--sz": `${9 + (i % 4) * 3}px`, "--dx": `${(i % 2 ? 1 : -1) * (24 + (i % 3) * 22)}px`, "--pc": i % 3 === 0 ? "#f0b4bb" : i % 3 === 1 ? "#d6a966" : "#2a2224" }} />
      ))}
    </div>
  );
}
