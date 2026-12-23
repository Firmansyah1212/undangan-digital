// Ilustrasi orisinal tema Enchanted Anime (gaya lukisan tangan / watercolor).
// Semua gambar dibuat sendiri dengan SVG; tidak meniru karakter, adegan, atau aset film/studio mana pun.
// <AniDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#ani-...">.

const FLOWERS = [
  ["#ffb3c1", 24, 46], ["#fff6d6", 60, 52], ["#c9b6f0", 96, 44], ["#ffd37a", 138, 50],
  ["#ffffff", 178, 46], ["#ffb3c1", 220, 52], ["#c9b6f0", 262, 45], ["#fff6d6", 300, 51],
  ["#ffd37a", 342, 46], ["#ffffff", 378, 52],
];

export function AniDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ani-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
          <stop offset=".35" stopColor="#ffe9a8" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ani-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff7c4" stopOpacity="1" />
          <stop offset="1" stopColor="#fff7c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ani-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6d98a" /><stop offset=".5" stopColor="#d99a3f" /><stop offset="1" stopColor="#f3cf7a" />
        </linearGradient>

        <symbol id="ani-cloud" viewBox="0 0 160 60">
          <g fill="#fff">
            <ellipse cx="46" cy="40" rx="40" ry="16" opacity=".95" />
            <ellipse cx="82" cy="30" rx="34" ry="22" opacity=".97" />
            <ellipse cx="116" cy="40" rx="38" ry="15" opacity=".95" />
            <ellipse cx="68" cy="22" rx="22" ry="14" opacity=".9" />
          </g>
          <ellipse cx="80" cy="50" rx="62" ry="7" fill="#bfdcf2" opacity=".35" />
        </symbol>

        <symbol id="ani-flower" viewBox="-12 -12 24 24">
          <g fill="currentColor">
            <ellipse cx="0" cy="-6.5" rx="4.3" ry="6" /><ellipse cx="0" cy="6.5" rx="4.3" ry="6" />
            <ellipse cx="-6.5" cy="0" rx="6" ry="4.3" /><ellipse cx="6.5" cy="0" rx="6" ry="4.3" />
          </g>
          <circle r="3.4" fill="#f7b93e" /><circle r="3.4" fill="#fff" opacity=".25" cx="-.8" cy="-.8" />
        </symbol>

        <symbol id="ani-bfly" viewBox="-22 -16 44 32">
          <g className="ani-wing l"><path d="M0 0C-8-18-24-16-21-4C-19 4-8 5 0 0z" fill="#c9b6f0" /><path d="M0 1C-6 12-16 14-14 7C-13 3-6 1 0 1z" fill="#ffb3c1" /></g>
          <g className="ani-wing r"><path d="M0 0C8-18 24-16 21-4C19 4 8 5 0 0z" fill="#c9b6f0" /><path d="M0 1C6 12 16 14 14 7C13 3 6 1 0 1z" fill="#ffb3c1" /></g>
          <ellipse rx="1.4" ry="7" fill="#5a4a6a" />
        </symbol>

        <symbol id="ani-bird" viewBox="-14 -8 28 14">
          <path d="M-13 0Q-7-8 0 0Q7-8 13 0" fill="none" stroke="#5b6f8e" strokeWidth="2" strokeLinecap="round" />
        </symbol>

        <symbol id="ani-lantern" viewBox="0 0 40 80">
          <rect x="6" y="70" width="28" height="8" rx="2" fill="#a9b3a5" />
          <rect x="16" y="38" width="8" height="34" fill="#c3ccbf" />
          <rect x="8" y="26" width="24" height="14" rx="2" fill="#b4bdb0" />
          <rect x="12" y="29" width="16" height="8" rx="1.5" fill="#ffe08a" />
          <circle cx="20" cy="33" r="14" fill="url(#ani-glow)" opacity=".8" />
          <path d="M2 26Q20 6 38 26z" fill="#9aa596" />
          <circle cx="20" cy="9" r="3.4" fill="#b4bdb0" />
        </symbol>

        <symbol id="ani-tree" viewBox="0 0 160 200">
          <path d="M74 200C76 160 72 130 66 96L88 96C84 130 84 160 90 200z" fill="#8a6446" />
          <path d="M78 130C60 118 50 104 40 96" stroke="#8a6446" strokeWidth="5" fill="none" strokeLinecap="round" />
          <g>
            <ellipse cx="80" cy="62" rx="62" ry="50" fill="#5fae6a" />
            <ellipse cx="42" cy="80" rx="40" ry="32" fill="#6fbf72" />
            <ellipse cx="122" cy="78" rx="38" ry="31" fill="#56a463" />
            <ellipse cx="84" cy="40" rx="40" ry="28" fill="#86d082" />
            <ellipse cx="62" cy="52" rx="22" ry="14" fill="#a6e09a" opacity=".8" />
            <ellipse cx="112" cy="94" rx="30" ry="14" fill="#3f8e58" opacity=".45" />
          </g>
          <g fill="#fff" opacity=".85"><circle cx="52" cy="68" r="2.6" /><circle cx="96" cy="48" r="2.6" /><circle cx="124" cy="82" r="2.6" /><circle cx="76" cy="90" r="2.6" /></g>
        </symbol>

        <symbol id="ani-house" viewBox="0 0 180 130">
          <rect x="22" y="58" width="136" height="56" fill="#fbf1dc" />
          <rect x="22" y="58" width="136" height="6" fill="#e9d9b8" />
          <g fill="#c98f60"><rect x="30" y="64" width="4" height="50" /><rect x="86" y="64" width="4" height="50" /><rect x="146" y="64" width="4" height="50" /></g>
          <rect x="40" y="72" width="40" height="42" fill="#fff8e6" stroke="#c98f60" strokeWidth="2" />
          <path d="M60 72v42M40 93h40" stroke="#c98f60" strokeWidth="1.4" />
          <rect x="96" y="72" width="40" height="42" fill="#ffe9a8" stroke="#c98f60" strokeWidth="2" />
          <path d="M116 72v42M96 93h40" stroke="#d6a56f" strokeWidth="1.4" />
          <path d="M6 62Q90 -6 174 62L158 66Q90 20 22 66z" fill="#c8664f" />
          <path d="M22 66Q90 20 158 66L150 70Q90 34 30 70z" fill="#a84c3d" />
          <path d="M16 54Q90 4 164 54" stroke="#e08a6e" strokeWidth="3" fill="none" opacity=".7" />
          <rect x="14" y="112" width="152" height="8" rx="2" fill="#b98557" />
          <rect x="140" y="26" width="12" height="26" fill="#d8c5a2" />
        </symbol>

        <symbol id="ani-spirit" viewBox="-24 -30 48 50">
          <circle r="28" cy="-4" fill="url(#ani-glow)" opacity=".55" />
          <ellipse cx="0" cy="2" rx="14" ry="15" fill="#fffdf2" />
          <ellipse cx="0" cy="6" rx="12" ry="9" fill="#e9f5d8" opacity=".7" />
          <ellipse cx="-5" cy="0" rx="2" ry="3" fill="#3c4a3a" /><ellipse cx="5" cy="0" rx="2" ry="3" fill="#3c4a3a" />
          <circle cx="-5.6" cy="-1" r=".8" fill="#fff" /><circle cx="4.4" cy="-1" r=".8" fill="#fff" />
          <ellipse cx="-9" cy="6" rx="2.6" ry="1.6" fill="#ffb3c1" opacity=".85" /><ellipse cx="9" cy="6" rx="2.6" ry="1.6" fill="#ffb3c1" opacity=".85" />
          <path d="M-3 8Q0 10 3 8" stroke="#3c4a3a" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M0-12C-8-22-3-28 2-27C6-26 8-20 0-12z" fill="#7fc47a" /><path d="M0-12C-4-18-3-24 1-26" stroke="#4f9c5e" strokeWidth=".8" fill="none" />
        </symbol>
      </defs>
    </svg>
  );
}

// Pemandangan lengkap: gunung berkabut, bukit, pohon besar, rumah desa, jalan setapak, lentera, bunga.
export function AniScene({ className = "", house = true }) {
  return (
    <svg className={`ani-scene ${className}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <circle className="ani-sunhalo" cx="300" cy="86" r="120" fill="url(#ani-sun)" />
      <g className="ani-cl ani-cl1"><use href="#ani-cloud" x="30" y="30" width="130" height="49" /></g>
      <g className="ani-cl ani-cl2"><use href="#ani-cloud" x="210" y="52" width="100" height="38" /></g>
      <g className="ani-cl ani-cl3"><use href="#ani-cloud" x="-40" y="100" width="90" height="34" /></g>
      <g className="ani-birds">
        <use href="#ani-bird" x="150" y="64" width="22" height="11" /><use href="#ani-bird" x="178" y="78" width="16" height="8" /><use href="#ani-bird" x="124" y="86" width="14" height="7" />
      </g>
      <path className="ani-m1" d="M-10 190L40 128L78 164L130 108L196 178L250 126L312 172L360 134L420 186V300H-10z" />
      <path className="ani-m2" d="M-10 214L60 164L120 204L180 150L246 208L318 160L420 214V300H-10z" />
      <ellipse className="ani-mist" cx="200" cy="206" rx="260" ry="22" />
      <path className="ani-h1" d="M-10 232Q80 192 180 226T420 214V300H-10z" />
      {house && <use href="#ani-house" x="236" y="170" width="112" height="81" />}
      <use href="#ani-tree" x="-6" y="120" width="112" height="140" />
      <path className="ani-h2" d="M-10 262Q100 226 220 258T420 244V300H-10z" />
      <path className="ani-path" d="M210 300C196 284 250 276 238 262C226 250 204 252 232 244" />
      <use className="ani-lt" href="#ani-lantern" x="186" y="236" width="20" height="40" />
      <g className="ani-flws">
        {FLOWERS.map(([c, x, y], i) => (
          <use key={i} href="#ani-flower" x={x - 7 + (i % 3) * 3} y={y + 214 - 40 + (i % 2) * 4} width={10 + (i % 3) * 2} height={10 + (i % 3) * 2} style={{ color: c }} />
        ))}
      </g>
      <path className="ani-h3" d="M-10 288Q120 262 260 284T420 276V300H-10z" />
    </svg>
  );
}

// Padang rumput depan: rumput dan bunga yang bergoyang.
export function AniMeadow({ className = "" }) {
  const blades = [];
  for (let i = 0; i < 26; i++) {
    const x = 8 + i * 15.2;
    const h = 22 + ((i * 7) % 5) * 6;
    blades.push(
      <path key={i} className={`ani-blade b${i % 3}`} style={{ transformOrigin: `${x}px 80px`, animationDelay: `${(i % 7) * -0.6}s` }}
        d={`M${x - 3} 80Q${x - 1} ${80 - h * 0.6} ${x + (i % 2 ? 4 : -4)} ${80 - h}Q${x + 2} ${80 - h * 0.5} ${x + 3} 80z`} />
    );
  }
  return (
    <svg className={`ani-meadow ${className}`} viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="ani-mbase" d="M0 40Q60 24 130 38T270 34T400 40V80H0z" />
      {blades}
      {FLOWERS.map(([c, x, y], i) => (
        <g key={i} className="ani-flw" style={{ transformOrigin: `${x}px 80px`, animationDelay: `${(i % 5) * -0.9}s` }}>
          <path d={`M${x} 80V${y - 6}`} stroke="#4f9c5e" strokeWidth="1.6" />
          <use href="#ani-flower" x={x - 7} y={y - 22} width="14" height="14" style={{ color: c }} />
        </g>
      ))}
    </svg>
  );
}

// Pasangan anime orisinal (chibi): mempelai pria bersetelan, mempelai wanita bergaun dan berkerudung tipis.
export function AniCouple({ className = "" }) {
  return (
    <svg className={`ani-couple ${className}`} viewBox="0 0 170 200" aria-hidden="true" focusable="false">
      <ellipse cx="85" cy="192" rx="62" ry="7" fill="#3f8e58" opacity=".35" />
      {/* mempelai pria */}
      <g>
        <path d="M30 192V132Q30 112 52 112Q72 112 72 132V192z" fill="#33406b" />
        <path d="M44 112L51 134L58 112z" fill="#fff" /><path d="M49.5 120h3l-1.5 14z" fill="#d9768b" />
        <path d="M30 192V150h42v42z" fill="#2c375e" />
        <ellipse cx="51" cy="82" rx="23" ry="25" fill="#fde0cc" />
        <path d="M27 80Q24 48 52 48Q80 48 76 80Q70 62 58 62Q40 58 32 70Q29 74 27 80z" fill="#3a2f3e" />
        <path d="M29 72Q22 78 27 96Q28 84 33 76z" fill="#3a2f3e" /><path d="M74 72Q80 78 75 94Q74 84 70 76z" fill="#3a2f3e" />
        <ellipse cx="42" cy="84" rx="4.6" ry="6.4" fill="#3a2f3e" /><ellipse cx="62" cy="84" rx="4.6" ry="6.4" fill="#3a2f3e" />
        <circle cx="43.6" cy="81.6" r="1.8" fill="#fff" /><circle cx="63.6" cy="81.6" r="1.8" fill="#fff" />
        <ellipse cx="35" cy="95" rx="4.4" ry="2.6" fill="#ffb3c1" opacity=".8" /><ellipse cx="68" cy="95" rx="4.4" ry="2.6" fill="#ffb3c1" opacity=".8" />
        <path d="M47 99Q52 103 57 99" stroke="#a35a5a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
      {/* mempelai wanita */}
      <g>
        <path d="M96 192L104 128Q118 112 132 128L150 192z" fill="#fffdf6" />
        <path d="M104 150Q122 160 146 150M102 170Q124 182 148 170" stroke="#e6dcc4" strokeWidth="1.4" fill="none" />
        <path d="M100 128Q118 118 134 128L130 140Q118 134 104 140z" fill="#fff" stroke="#efe5cf" strokeWidth="1" />
        <path d="M82 148Q96 156 108 150" stroke="#fde0cc" strokeWidth="6" strokeLinecap="round" fill="none" />
        <ellipse cx="119" cy="82" rx="23" ry="25" fill="#fde0cc" />
        <path d="M94 84Q92 46 120 46Q148 46 144 84Q142 66 128 62Q106 62 98 74Q96 78 94 84z" fill="#7b4a3a" />
        <path d="M94 80Q88 110 100 132Q96 108 100 88z" fill="#7b4a3a" /><path d="M144 80Q150 110 138 132Q142 108 140 88z" fill="#7b4a3a" />
        <ellipse cx="110" cy="85" rx="4.8" ry="6.8" fill="#6a3b4a" /><ellipse cx="130" cy="85" rx="4.8" ry="6.8" fill="#6a3b4a" />
        <circle cx="111.6" cy="82.6" r="1.9" fill="#fff" /><circle cx="131.6" cy="82.6" r="1.9" fill="#fff" />
        <ellipse cx="102" cy="96" rx="4.4" ry="2.6" fill="#ffb3c1" opacity=".85" /><ellipse cx="136" cy="96" rx="4.4" ry="2.6" fill="#ffb3c1" opacity=".85" />
        <path d="M115 100Q120 104 125 100" stroke="#c0606a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M96 56Q120 30 146 58Q132 44 120 46Q106 44 96 56z" fill="#fff" opacity=".85" />
        <use href="#ani-flower" x="132" y="48" width="14" height="14" style={{ color: "#ffb3c1" }} />
        <use href="#ani-flower" x="96" y="52" width="11" height="11" style={{ color: "#c9b6f0" }} />
        <g><circle cx="146" cy="150" r="8" fill="#ffd37a" /><circle cx="140" cy="146" r="5.5" fill="#ffb3c1" /><circle cx="150" cy="144" r="5" fill="#c9b6f0" /><circle cx="146" cy="156" r="4.4" fill="#fff" /></g>
      </g>
      <path d="M70 150Q82 154 92 152" stroke="#fde0cc" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// Roh penjaga taman kecil (orisinal).
export function AniSpirit({ className = "" }) {
  return (
    <svg className={`ani-spirit ${className}`} viewBox="-24 -30 48 50" aria-hidden="true" focusable="false"><use href="#ani-spirit" x="-24" y="-30" width="48" height="50" /></svg>
  );
}

export function AniBfly({ className = "", style }) {
  return (
    <svg className={`ani-bf ${className}`} style={style} viewBox="-22 -16 44 32" aria-hidden="true" focusable="false"><use href="#ani-bfly" x="-22" y="-16" width="44" height="32" /></svg>
  );
}

// Kunang-kunang & kelopak: elemen CSS ringan, posisi deterministik (aman untuk SSR).
export function AniFlies({ n = 9 }) {
  return (
    <div className="ani-flies" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37 + 8) % 92}%`, top: `${(i * 53 + 12) % 80}%`, animationDelay: `${(i % 5) * -1.3}s`, animationDuration: `${5 + (i % 4)}s` }} />
      ))}
    </div>
  );
}

export function AniPetals({ n = 6 }) {
  return (
    <div className="ani-petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 29 + 6) % 94}%`, animationDelay: `${i * -2.1}s`, animationDuration: `${12 + (i % 4) * 2}s` }} />
      ))}
    </div>
  );
}

export function AniDivider({ className = "" }) {
  return (
    <svg className={`ani-div ${className}`} viewBox="0 0 220 24" aria-hidden="true" focusable="false">
      <path d="M8 12Q40 2 70 12T110 12T150 12T212 12" stroke="#6fb072" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M40 8c-4-6-10-3-8 1zM74 16c-3 6-10 4-8-1zM146 8c4-6 10-3 8 1zM180 16c3 6 10 4 8-1z" fill="#8ccf86" />
      <use href="#ani-flower" x="98" y="0" width="24" height="24" style={{ color: "#ffb3c1" }} />
    </svg>
  );
}

export function AniMono({ a, b, className = "" }) {
  return (
    <svg className={`ani-mono ${className}`} viewBox="0 0 120 120" role="img" aria-label={`Monogram ${a} dan ${b}`}>
      <circle cx="60" cy="60" r="44" fill="rgba(255,255,255,.55)" stroke="url(#ani-gold)" strokeWidth="2" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="url(#ani-gold)" strokeWidth=".8" strokeDasharray="2 3" />
      <use href="#ani-flower" x="46" y="2" width="28" height="28" style={{ color: "#ffb3c1" }} />
      <use href="#ani-flower" x="8" y="48" width="18" height="18" style={{ color: "#c9b6f0" }} />
      <use href="#ani-flower" x="94" y="48" width="18" height="18" style={{ color: "#ffd37a" }} />
      <text x="60" y="68" textAnchor="middle" fontFamily="'Lora',Georgia,serif" fontStyle="italic" fontSize="30" fill="#3f6b57">{a}<tspan fill="#d99a3f" fontSize="18">&amp;</tspan>{b}</text>
    </svg>
  );
}

export function AniIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "#d99a3f", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>;
}
