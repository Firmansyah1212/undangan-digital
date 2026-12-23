// Ornamen orisinal tema Obsidian Royale (hitam & emas): filigree, mawar, chandelier, crest, bingkai Victorian.
// <ObDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#ob-...">.

export function ObDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ob-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e3b3" /><stop offset=".28" stopColor="#c5a15b" /><stop offset=".55" stopColor="#f1dc9f" /><stop offset=".8" stopColor="#b08a43" /><stop offset="1" stopColor="#e8d5a3" />
        </linearGradient>
        <radialGradient id="ob-flame" cx="50%" cy="60%" r="50%"><stop offset="0" stopColor="#fff6cf" /><stop offset=".5" stopColor="#ffd77a" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>

        <symbol id="ob-rose" viewBox="-30 -30 60 60">
          <circle r="26" fill="currentColor" />
          <circle r="26" fill="none" stroke="url(#ob-gold)" strokeWidth="1.4" />
          <g fill="none" stroke="rgba(0,0,0,.42)" strokeWidth="1.3" strokeLinecap="round">
            <path d="M-20 -6C-18 -20 2 -24 14 -16C24 -8 22 10 10 18C-2 24 -18 18 -22 6" />
            <path d="M-14 -2C-12 -13 0 -16 9 -10C16 -4 14 8 6 12C-2 16 -12 12 -14 4" />
            <path d="M-8 0C-6 -8 2 -9 6 -4C9 0 6 7 0 8C-5 9 -9 5 -8 1" />
          </g>
          <g fill="none" stroke="url(#ob-gold)" strokeWidth=".9" strokeLinecap="round" opacity=".9">
            <path d="M-17 -12C-9 -22 8 -22 16 -12" /><path d="M20 -2C22 8 14 18 4 20" /><path d="M-20 4C-16 14 -8 20 0 21" />
            <path d="M-3 -2C-1 -5 3 -4 3 0C3 3 -1 4 -3 2" />
          </g>
          <circle r="2.2" fill="url(#ob-gold)" />
        </symbol>

        <symbol id="ob-leaf" viewBox="0 0 40 20">
          <path d="M1 10C10 0 28 0 39 10C28 20 10 20 1 10z" fill="url(#ob-gold)" />
          <path d="M3 10H37" stroke="rgba(0,0,0,.4)" strokeWidth=".8" />
          <path d="M12 10L18 4M12 10L18 16M22 10L28 4M22 10L28 16" stroke="rgba(0,0,0,.3)" strokeWidth=".6" />
        </symbol>

        <symbol id="ob-gem" viewBox="-8 -10 16 20">
          <path d="M0 -9L6 -3L0 9L-6 -3z" fill="url(#ob-gold)" /><path d="M-6 -3H6M0 -9V9" stroke="rgba(0,0,0,.35)" strokeWidth=".6" />
        </symbol>
      </defs>
    </svg>
  );
}

const G = { fill: "none", stroke: "url(#ob-gold)", strokeLinecap: "round", strokeLinejoin: "round" };

// Ornamen sudut: filigree + scrollwork + mawar. Dipakai untuk bingkai dan sudut halaman.
export function ObCorner({ className = "", rose = "#6b2236" }) {
  return (
    <svg className={`ob-corner ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <path d="M8 8H120M8 8V120" {...G} strokeWidth="2.4" />
      <path d="M16 16H100M16 16V100" {...G} strokeWidth="1" opacity=".8" />
      <path d="M16 16C70 14 112 34 118 74C122 100 92 108 84 90C78 76 96 66 102 76" {...G} strokeWidth="1.6" />
      <path d="M16 16C14 70 34 112 74 118C100 122 108 92 90 84C76 78 66 96 76 102" {...G} strokeWidth="1.6" />
      <path d="M44 20C60 28 70 40 74 56M20 44C28 60 40 70 56 74" {...G} strokeWidth="1" opacity=".85" />
      <g>
        <use href="#ob-leaf" x="58" y="6" width="34" height="17" />
        <use href="#ob-leaf" x="96" y="6" width="26" height="13" />
        <use href="#ob-leaf" x="6" y="58" width="34" height="17" transform="rotate(90 23 66.5)" />
        <use href="#ob-leaf" x="6" y="96" width="26" height="13" transform="rotate(90 19 102.5)" />
        <use href="#ob-leaf" x="52" y="40" width="28" height="14" transform="rotate(38 66 47)" />
        <use href="#ob-leaf" x="20" y="52" width="28" height="14" transform="rotate(52 34 59)" />
      </g>
      <use href="#ob-rose" x="4" y="4" width="64" height="64" style={{ color: rose }} />
      <use href="#ob-rose" x="74" y="46" width="30" height="30" style={{ color: "#161616" }} />
      <use href="#ob-rose" x="46" y="74" width="26" height="26" style={{ color: "#f5f0e6" }} />
      <circle cx="122" cy="10" r="3" fill="url(#ob-gold)" /><circle cx="10" cy="122" r="3" fill="url(#ob-gold)" />
    </svg>
  );
}

// Bingkai Victorian: garis ganda emas + empat sudut berornamen.
export function ObFrame({ className = "" }) {
  return (
    <div className={`ob-frame ${className}`} aria-hidden="true">
      <ObCorner className="tl" /><ObCorner className="tr" rose="#161616" /><ObCorner className="bl" rose="#f5f0e6" /><ObCorner className="br" />
    </div>
  );
}

export function ObChandelier({ className = "" }) {
  const drops = [[40, 118], [64, 132], [92, 142], [120, 146], [148, 142], [176, 132], [200, 118]];
  return (
    <svg className={`ob-chand ${className}`} viewBox="0 0 240 190" aria-hidden="true" focusable="false">
      <path d="M120 0V40" {...G} strokeWidth="2" />
      <circle cx="120" cy="44" r="6" fill="url(#ob-gold)" />
      <path d="M120 50V70" {...G} strokeWidth="3" />
      <path d="M32 96C52 78 88 74 120 74C152 74 188 78 208 96" {...G} strokeWidth="2.4" />
      <path d="M52 112C70 98 96 94 120 94C144 94 170 98 188 112" {...G} strokeWidth="1.8" />
      <path d="M120 74C96 78 66 92 56 108M120 74C144 78 174 92 184 108" {...G} strokeWidth="1.2" opacity=".8" />
      {[[34, 90], [76, 80], [120, 76], [164, 80], [206, 90]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 3} y={y - 16} width="6" height="14" rx="1.5" fill="#f5f0e6" /><rect x={x - 5} y={y - 3} width="10" height="4" rx="1" fill="url(#ob-gold)" />
          <ellipse className="ob-flame" cx={x} cy={y - 22} rx="4.5" ry="7" fill="url(#ob-flame)" style={{ animationDelay: `${i * -0.7}s` }} />
        </g>
      ))}
      {drops.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y - 18}V${y - 6}`} stroke="#c5a15b" strokeWidth=".8" />
          <use href="#ob-gem" x={x - 6} y={y - 8} width="12" height="18" />
        </g>
      ))}
      <path d="M120 96V150" stroke="#c5a15b" strokeWidth=".8" />
      <use href="#ob-gem" x="110" y="150" width="20" height="30" />
    </svg>
  );
}

// Crest kerajaan: mahkota, rangkaian daun laurel, dan monogram.
export function ObCrest({ a, b, className = "" }) {
  return (
    <svg className={`ob-crest ${className}`} viewBox="0 0 140 130" role="img" aria-label={`Crest ${a} dan ${b}`}>
      <path d="M40 40L48 18L62 32L70 12L78 32L92 18L100 40z" fill="url(#ob-gold)" />
      <path d="M40 40H100V47H40z" fill="url(#ob-gold)" /><path d="M42 43.5H98" stroke="rgba(0,0,0,.4)" strokeWidth=".7" />
      <circle cx="48" cy="17" r="3" fill="#f5f0e6" /><circle cx="70" cy="11" r="3.4" fill="#541c2b" stroke="#e8d5a3" strokeWidth=".8" /><circle cx="92" cy="17" r="3" fill="#f5f0e6" />
      <circle cx="70" cy="86" r="34" fill="#0e0e0e" stroke="url(#ob-gold)" strokeWidth="2.2" />
      <circle cx="70" cy="86" r="29" fill="none" stroke="url(#ob-gold)" strokeWidth=".8" strokeDasharray="1.5 3" />
      <text x="70" y="94" textAnchor="middle" fontFamily="'Cinzel','Cormorant Garamond',serif" fontSize="23" fontWeight="500" fill="#e8d5a3">{a}<tspan fill="#c5a15b" fontSize="14"> &amp; </tspan>{b}</text>
      <g transform="translate(70 86)">
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <use key={i} href="#ob-leaf" x="-6" y="-5" width="22" height="11" transform={`rotate(${-96 + i * 24} 0 0) translate(30 0) rotate(${70})`} />
            ))}
          </g>
        ))}
      </g>
      <path d="M26 124Q70 112 114 124" {...G} strokeWidth="1.4" />
    </svg>
  );
}

export function ObDivider({ className = "" }) {
  return (
    <svg className={`ob-div ${className}`} viewBox="0 0 260 28" aria-hidden="true" focusable="false">
      <path d="M4 14H98M162 14H256" {...G} strokeWidth="1" />
      <path d="M20 14C34 4 50 4 62 14C74 24 88 24 98 14M162 14C172 24 186 24 198 14C210 4 226 4 240 14" {...G} strokeWidth="1.2" />
      <path d="M130 3L140 14L130 25L120 14z" fill="url(#ob-gold)" />
      <circle cx="108" cy="14" r="2.4" fill="url(#ob-gold)" /><circle cx="152" cy="14" r="2.4" fill="url(#ob-gold)" />
      <circle cx="130" cy="14" r="2" fill="#080808" />
    </svg>
  );
}

export function ObRose({ color = "#541c2b", className = "", style }) {
  return (
    <svg className={`ob-rosebud ${className}`} style={style} viewBox="-30 -30 60 60" aria-hidden="true" focusable="false"><use href="#ob-rose" x="-30" y="-30" width="60" height="60" style={{ color }} /></svg>
  );
}

// Pita emas untuk bagian hadiah.
export function ObRibbon({ className = "" }) {
  return (
    <svg className={`ob-ribbon ${className}`} viewBox="0 0 160 120" aria-hidden="true" focusable="false">
      <path d="M80 70C50 30 14 30 14 54C14 78 52 78 80 70z" fill="url(#ob-gold)" /><path d="M80 70C110 30 146 30 146 54C146 78 108 78 80 70z" fill="url(#ob-gold)" />
      <path d="M80 72C60 90 34 108 22 116L40 90M80 72C100 90 126 108 138 116L120 90" fill="url(#ob-gold)" stroke="rgba(0,0,0,.35)" strokeWidth=".8" />
      <path d="M22 52C36 42 56 46 70 66M138 52C124 42 104 46 90 66" stroke="rgba(0,0,0,.35)" strokeWidth=".9" fill="none" />
      <rect x="68" y="58" width="24" height="22" rx="6" fill="url(#ob-gold)" stroke="rgba(0,0,0,.4)" strokeWidth=".8" />
    </svg>
  );
}

export function ObDust({ n = 14 }) {
  return (
    <div className="ob-dust" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 41 + 7) % 96}%`, top: `${(i * 57 + 9) % 90}%`, animationDelay: `${(i % 6) * -1.4}s`, animationDuration: `${6 + (i % 5)}s` }} />
      ))}
    </div>
  );
}

export function ObPetals({ n = 6 }) {
  return (
    <div className="ob-petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 31 + 5) % 94}%`, animationDelay: `${i * -2.6}s`, animationDuration: `${15 + (i % 4) * 2}s` }} />
      ))}
    </div>
  );
}

export function ObIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 24, height: 24, fill: "none", stroke: "#c5a15b", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="6.6" strokeDasharray="1 2" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /><path d="M9 3.6l1 1.4M15 3.6l-1 1.4" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M8 14h2M14 14h2M8 17h2" /></svg>;
}
