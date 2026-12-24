// Ornamen orisinal tema Noor Al-Jannah (Islamic Luxury Wedding): pointed arch, mihrab, bintang delapan,
// arabesque, lentera, kubah & menara masjid, bulan sabit. Semuanya SVG buatan sendiri.
// <NjDefs/> digambar SEKALI per halaman; bagian lain memakai <use href="#nj-..."> atau clip-path:url(#nj-...).

export function NjDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nj-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e3b0" /><stop offset=".3" stopColor="#d6b66f" /><stop offset=".6" stopColor="#f0dba0" /><stop offset=".85" stopColor="#b99552" /><stop offset="1" stopColor="#e6cf93" />
        </linearGradient>
        <radialGradient id="nj-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe9a8" stopOpacity="1" /><stop offset=".5" stopColor="#ffd77a" stopOpacity=".45" /><stop offset="1" stopColor="#ffd77a" stopOpacity="0" /></radialGradient>
        <radialGradient id="nj-white" cx="42%" cy="40%" r="62%"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#fbf4e4" /><stop offset="1" stopColor="#e9ddc7" /></radialGradient>

        {/* bentuk lengkung runcing (pointed arch) yang mengikuti ukuran elemen */}
        <clipPath id="nj-clip-photo" clipPathUnits="objectBoundingBox"><path d="M0 1V.4C0 .24 .3 .12 .5 0C.7 .12 1 .24 1 .4V1z" /></clipPath>
        <clipPath id="nj-clip-card" clipPathUnits="objectBoundingBox"><path d="M0 1V.17C0 .1 .32 .05 .5 0C.68 .05 1 .1 1 .17V1z" /></clipPath>

        <symbol id="nj-star8" viewBox="-12 -12 24 24">
          <path d="M-8 -8H8V8H-8z" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M-8 -8H8V8H-8z" transform="rotate(45)" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
          <circle r="2.4" fill="currentColor" />
          <path d="M0 -11.6V-9M0 11.6V9M-11.6 0H-9M11.6 0H9" stroke="currentColor" strokeWidth=".8" />
        </symbol>

        <symbol id="nj-star8f" viewBox="-12 -12 24 24">
          <path d="M0 -11L3.4 -8L8 -8L8 -3.4L11 0L8 3.4L8 8L3.4 8L0 11L-3.4 8L-8 8L-8 3.4L-11 0L-8 -3.4L-8 -8L-3.4 -8z" fill="url(#nj-gold)" stroke="#8a6a2e" strokeWidth=".5" />
          <circle r="3.2" fill="#064e3b" /><circle r="1.4" fill="#f0dba0" />
        </symbol>

        <symbol id="nj-leaf" viewBox="0 0 40 20">
          <path d="M1 10C10 0 28 0 39 10C28 20 10 20 1 10z" fill="url(#nj-gold)" />
          <path d="M3 10H37" stroke="rgba(60,40,0,.4)" strokeWidth=".8" />
          <path d="M12 10L18 4M12 10L18 16M22 10L28 4M22 10L28 16" stroke="rgba(60,40,0,.3)" strokeWidth=".6" />
        </symbol>

        <symbol id="nj-rose" viewBox="-12 -12 24 24">
          <circle r="11" fill="url(#nj-white)" stroke="#d6b66f" strokeWidth=".8" />
          <g fill="none" stroke="rgba(150,120,60,.55)" strokeWidth=".6" strokeLinecap="round">
            <path d="M-8 -2C-7 -8 0 -10 5 -7C9 -4 8 3 4 6C0 9 -7 7 -9 2" /><path d="M-4 -1C-3 -5 1 -6 3.6 -3.6C6 -1 5 3 2 4C-1 5 -4 3 -4.6 .6" /><path d="M-1 0C0 -2 2 -2 2.4 0C2.6 1.6 .8 2.4 -.4 1.6" />
          </g>
          <circle r="1.1" fill="#d6b66f" />
        </symbol>

        <symbol id="nj-crescent" viewBox="-14 -14 28 28">
          <path d="M5 -11A11 11 0 1 0 5 11A8.6 8.6 0 1 1 5 -11z" fill="url(#nj-gold)" stroke="#8a6a2e" strokeWidth=".5" />
          <path d="M8 -2L9.4 1L12.6 1.2L10.2 3.4L11 6.6L8 4.8L5 6.6L5.8 3.4L3.4 1.2L6.6 1z" fill="url(#nj-gold)" />
        </symbol>

        <symbol id="nj-lantern" viewBox="0 0 60 130">
          <circle cx="30" cy="70" r="34" fill="url(#nj-glow)" className="nj-lglow" />
          <path d="M30 0V30" stroke="#b99552" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="30" cy="4" r="3" fill="url(#nj-gold)" />
          <path d="M20 40C20 30 26 28 30 22C34 28 40 30 40 40z" fill="url(#nj-gold)" stroke="#8a6a2e" strokeWidth=".6" />
          <circle cx="30" cy="20" r="2.6" fill="url(#nj-gold)" />
          <path d="M16 42H44L48 92C40 98 20 98 12 92z" fill="#ffe59a" fillOpacity=".78" stroke="url(#nj-gold)" strokeWidth="2.2" />
          <path d="M30 42V96M22 42L19 95M38 42L41 95" stroke="url(#nj-gold)" strokeWidth="1.4" />
          <path d="M18 62C26 56 34 56 42 62M17 78C26 72 34 72 43 78" stroke="#b99552" strokeWidth=".9" fill="none" />
          <path d="M16 42H44" stroke="url(#nj-gold)" strokeWidth="3" />
          <path d="M14 98H46L42 104H18z" fill="url(#nj-gold)" /><path d="M26 104L30 122L34 104z" fill="url(#nj-gold)" />
          <circle cx="30" cy="124" r="2.6" fill="url(#nj-gold)" />
        </symbol>
      </defs>
    </svg>
  );
}

const G = { fill: "none", stroke: "url(#nj-gold)", strokeLinecap: "round", strokeLinejoin: "round" };

// Ornamen sudut arabesque: sulur emas, daun, bintang delapan, mawar putih.
export function NjCorner({ className = "", rose = true }) {
  return (
    <svg className={`nj-corner ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <path d="M6 6H118M6 6V118" {...G} strokeWidth="2.2" />
      <path d="M14 14H96M14 14V96" {...G} strokeWidth=".9" opacity=".8" />
      <path d="M14 14C66 12 108 32 114 72C118 98 90 106 82 88C76 74 94 64 100 74" {...G} strokeWidth="1.5" />
      <path d="M14 14C12 66 32 108 72 114C98 118 106 90 88 82C74 76 64 94 74 100" {...G} strokeWidth="1.5" />
      <path d="M42 20C58 28 68 40 72 56M20 42C28 58 40 68 56 74" {...G} strokeWidth="1" opacity=".85" />
      <use href="#nj-leaf" x="56" y="4" width="34" height="17" /><use href="#nj-leaf" x="94" y="4" width="26" height="13" />
      <use href="#nj-leaf" x="4" y="56" width="34" height="17" transform="rotate(90 21 64.5)" /><use href="#nj-leaf" x="4" y="94" width="26" height="13" transform="rotate(90 17 100.5)" />
      <use href="#nj-leaf" x="50" y="40" width="28" height="14" transform="rotate(38 64 47)" /><use href="#nj-leaf" x="18" y="50" width="28" height="14" transform="rotate(52 32 57)" />
      <use href="#nj-star8f" x="64" y="64" width="26" height="26" />
      {rose && <use href="#nj-rose" x="6" y="6" width="50" height="50" />}
      <circle cx="122" cy="10" r="2.6" fill="url(#nj-gold)" /><circle cx="10" cy="122" r="2.6" fill="url(#nj-gold)" />
    </svg>
  );
}

// Lentera gantung (berayun pelan, cahaya hangat).
export function NjLantern({ className = "", style }) {
  return <svg className={`nj-lantern ${className}`} style={style} viewBox="0 0 60 130" aria-hidden="true" focusable="false"><use href="#nj-lantern" width="60" height="130" /></svg>;
}

// Siluet masjid: kubah besar, menara, kubah kecil, bulan sabit.
export function NjSkyline({ className = "" }) {
  return (
    <svg className={`nj-skyline ${className}`} viewBox="0 0 400 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <g className="nj-sk-far">
        <path d="M0 130V96H30L38 84L46 96H80V130zM320 130V92H354L362 80L370 92H400V130z" />
        <path d="M118 130V84Q118 60 150 58Q182 60 182 84V130zM218 130V84Q218 60 250 58Q282 60 282 84V130z" />
      </g>
      <g className="nj-sk-near">
        <rect x="50" y="40" width="14" height="90" /><path d="M46 40H68L65 34H49z" /><path d="M52 34V22Q57 12 62 22V34z" /><path d="M57 12V4" stroke="#d6b66f" strokeWidth="1.4" />
        <rect x="336" y="40" width="14" height="90" /><path d="M332 40H354L351 34H335z" /><path d="M338 34V22Q343 12 348 22V34z" /><path d="M343 12V4" stroke="#d6b66f" strokeWidth="1.4" />
        <path d="M120 130V92Q120 64 160 60Q200 40 200 12Q200 40 240 60Q280 64 280 92V130z" opacity="0" />
        <path d="M124 130V88H276V130z" />
        <path d="M146 88Q146 54 200 46Q254 54 254 88z" />
        <path d="M168 54V44Q200 22 232 44V54z" />
        <path d="M80 130V104Q80 84 104 82Q128 84 128 104V130z" /><path d="M272 130V104Q272 84 296 82Q320 84 320 104V130z" />
      </g>
      <use href="#nj-crescent" x="190" y="-4" width="20" height="20" />
      <g fill="#ffd77a" className="nj-sk-win">
        <path d="M194 130V110Q200 100 206 110V130z" /><path d="M158 124V108Q164 98 170 108V124z" /><path d="M230 124V108Q236 98 242 108V124z" />
        <path d="M89 126V112Q95 104 101 112V126z" /><path d="M299 126V112Q305 104 311 112V126z" /><rect x="55" y="62" width="4" height="9" rx="2" /><rect x="341" y="62" width="4" height="9" rx="2" />
      </g>
    </svg>
  );
}

export function NjDivider({ className = "" }) {
  return (
    <svg className={`nj-div ${className}`} viewBox="0 0 260 28" aria-hidden="true" focusable="false">
      <path d="M4 14H100M160 14H256" {...G} strokeWidth="1" />
      <path d="M20 14C34 6 50 6 62 14C74 22 88 22 100 14M160 14C172 22 186 22 198 14C210 6 226 6 240 14" {...G} strokeWidth="1.1" />
      <use href="#nj-star8f" x="116" y="0" width="28" height="28" />
      <use href="#nj-star8" x="104" y="8" width="12" height="12" style={{ color: "#b99552" }} /><use href="#nj-star8" x="144" y="8" width="12" height="12" style={{ color: "#b99552" }} />
    </svg>
  );
}

export function NjMono({ a, b, className = "" }) {
  return (
    <svg className={`nj-mono ${className}`} viewBox="0 0 120 130" role="img" aria-label={`Monogram ${a} dan ${b}`}>
      <path d="M12 126V58C12 36 44 20 60 4C76 20 108 36 108 58V126z" fill="#064e3b" stroke="url(#nj-gold)" strokeWidth="2.4" />
      <path d="M20 120V59C20 41 48 27 60 14C72 27 100 41 100 59V120z" fill="none" stroke="url(#nj-gold)" strokeWidth=".9" />
      <use href="#nj-crescent" x="48" y="30" width="24" height="24" />
      <text x="60" y="92" textAnchor="middle" fontFamily="'Cinzel','Cormorant Garamond',serif" fontSize="22" fill="#f0dba0">{a}<tspan fill="#d6b66f" fontSize="14"> &amp; </tspan>{b}</text>
      <use href="#nj-star8f" x="48" y="100" width="24" height="24" />
    </svg>
  );
}

export function NjGift({ className = "" }) {
  return (
    <svg className={`nj-gift ${className}`} viewBox="0 0 150 124" aria-hidden="true" focusable="false">
      <rect x="24" y="58" width="102" height="60" rx="4" fill="#0b684b" stroke="url(#nj-gold)" strokeWidth="2" />
      <rect x="16" y="44" width="118" height="20" rx="4" fill="#064e3b" stroke="url(#nj-gold)" strokeWidth="2" />
      <rect x="67" y="44" width="16" height="74" fill="url(#nj-gold)" />
      <path d="M75 44C58 14 30 16 38 32C44 42 62 44 75 44zM75 44C92 14 120 16 112 32C106 42 88 44 75 44z" fill="url(#nj-gold)" stroke="#8a6a2e" strokeWidth="1" />
      <circle cx="75" cy="42" r="6" fill="#064e3b" stroke="url(#nj-gold)" strokeWidth="1.6" />
      <use href="#nj-star8" x="30" y="72" width="24" height="24" style={{ color: "#d6b66f" }} /><use href="#nj-star8" x="96" y="72" width="24" height="24" style={{ color: "#d6b66f" }} />
      <use href="#nj-star8f" x="36" y="98" width="14" height="14" /><use href="#nj-star8f" x="100" y="98" width="14" height="14" />
    </svg>
  );
}

export function NjStar({ className = "", style, filled = true }) {
  return <svg className={`nj-st ${className}`} style={style} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><use href={filled ? "#nj-star8f" : "#nj-star8"} x="-12" y="-12" width="24" height="24" style={{ color: "#d6b66f" }} /></svg>;
}

export function NjRose({ className = "", style }) {
  return <svg className={`nj-rs ${className}`} style={style} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false"><use href="#nj-rose" x="-12" y="-12" width="24" height="24" /></svg>;
}

export function NjCrescent({ className = "" }) {
  return <svg className={`nj-cr ${className}`} viewBox="-14 -14 28 28" aria-hidden="true" focusable="false"><use href="#nj-crescent" x="-14" y="-14" width="28" height="28" /></svg>;
}

// Bingkai mihrab besar (garis emas pointed arch + ukiran spandrel) untuk cover & penutup.
export function NjMihrab({ className = "" }) {
  return (
    <svg className={`nj-mihrab ${className}`} viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M3 148V52C3 32 36 16 50 3C64 16 97 32 97 52V148z" fill="none" stroke="url(#nj-gold)" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
      <path d="M7 148V53C7 35 38 20 50 8C62 20 93 35 93 53V148z" fill="none" stroke="url(#nj-gold)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".85" />
      <path d="M11 148V54C11 38 40 24 50 13C60 24 89 38 89 54V148z" fill="none" stroke="#b99552" strokeWidth=".8" vectorEffect="non-scaling-stroke" opacity=".6" strokeDasharray="3 3" />
    </svg>
  );
}

export function NjGlow({ n = 12 }) {
  return (
    <div className="nj-dust" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(i * 41 + 7) % 94}%`, top: `${(i * 57 + 9) % 88}%`, animationDelay: `${(i % 6) * -1.3}s`, animationDuration: `${6 + (i % 5)}s` }} />
      ))}
    </div>
  );
}

export function NjIcon({ kind }) {
  const c = { viewBox: "0 0 24 24", width: 24, height: 24, fill: "none", stroke: "#b99552", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  if (kind === "clock") return <svg {...c}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="6.6" strokeDasharray="1 2" /><path d="M12 7v5l3 2" /></svg>;
  if (kind === "pin") return <svg {...c}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><path d="M9.5 11V9.4Q12 6.4 14.5 9.4V11z" /></svg>;
  return <svg {...c}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /><path d="M12 12.4l1 1.8 2 .2-1.4 1.4.4 2L12 16.8l-2 1 .4-2L9 14.4l2-.2z" /></svg>;
}
