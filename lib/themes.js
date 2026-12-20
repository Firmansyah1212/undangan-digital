// Daftar tema undangan. id harus sama dengan nama kelas CSS: .theme-<id>.
//
// tier "hemat"   : tema sederhana (app/themes.css, sistem variabel .themed)
// tier "premium" : tema khusus dengan struktur dan animasi sendiri (app/premium.css).
//                  Hanya aktif untuk undangan berpaket Premium (kolom invitations.plan).
//
// fx.mode   : "fall" (jatuh), "rise" (naik), "twinkle" (berkelip), atau kosong = tanpa partikel
// fx.count  : jumlah partikel
// fx.shimmer: nama mempelai berkilau (tema hemat saja; tema premium mengatur sendiri di CSS)
// layout    : "curtain" = tirai pembuka (Royal Velvet), "envelope" = amplop pembuka (Wax Envelope), lainnya = hanya penanda gaya
export const THEMES = [
  // ------------------------- PREMIUM -------------------------
  {
    id: "riviera-blue",
    tier: "premium",
    name: "Riviera Blue",
    desc: "Ilustrasi kota pantai bergaya anime: awan melintas, ombak bergerak, dan perahu layar.",
    tags: ["Ilustrasi", "Modern", "Animasi"],
    colors: ["#5fb9f2", "#fffbe0", "#2f93dc"],
    fx: { mode: "twinkle", count: 10 },
    layout: "scene",
    isNew: true,
  },
  {
    id: "sakura-dusk",
    tier: "premium",
    name: "Sakura Dusk",
    desc: "Senja ungu dan merah muda dengan bulan besar, ranting sakura yang bergoyang, dan kelopak berjatuhan.",
    tags: ["Ilustrasi", "Floral", "Animasi"],
    colors: ["#2b1b4e", "#d46a9a", "#ffc2d6"],
    fx: { mode: "fall", count: 14 },
    layout: "scene",
    isNew: true,
  },
  {
    id: "lantern-night",
    tier: "premium",
    name: "Lantern Night",
    desc: "Langit malam berbintang, lampion hangat yang melayang naik, dan rumah kecil bercahaya.",
    tags: ["Ilustrasi", "Dark & moody", "Animasi"],
    colors: ["#0a1a38", "#ffc66b", "#1b4a78"],
    fx: { mode: "rise", count: 14 },
    layout: "scene",
    isNew: true,
  },
  {
    id: "golden-meadow",
    tier: "premium",
    name: "Golden Meadow",
    desc: "Padang hijau di pagi hari dengan balon udara terbang, awan melintas, dan kelopak bunga.",
    tags: ["Ilustrasi", "Ceria", "Animasi"],
    colors: ["#7ecbf3", "#5fae52", "#ffb347"],
    fx: { mode: "fall", count: 10 },
    layout: "scene",
    isNew: true,
  },
  {
    id: "wax-envelope",
    tier: "premium",
    name: "Wax Envelope",
    desc: "Amplop burgundy dengan segel lilin yang terbuka, foto polaroid berpita, dan kelopak jatuh.",
    tags: ["Elegan", "Vintage", "Animasi"],
    colors: ["#5b1020", "#f6eee2", "#b8913a"],
    fx: { mode: "fall", count: 10 },
    layout: "envelope",
    isNew: true,
  },
  {
    id: "oriental-red",
    tier: "premium",
    name: "Oriental Red",
    desc: "Merah dan emas bernuansa oriental, huruf 囍 yang bercahaya, foto lengkung yang naik perlahan.",
    tags: ["Tradisional", "Mewah", "Animasi"],
    colors: ["#7d0a0a", "#fff4e2", "#e6c36a"],
    fx: { mode: "twinkle", count: 14 },
    layout: "oriental",
    isNew: true,
  },
  {
    id: "baroque-frame",
    tier: "premium",
    name: "Baroque Frame",
    desc: "Bingkai emas ornamen dengan mawar burgundy yang bergoyang dan cahaya emas berdenyut.",
    tags: ["Luxury", "Dark & moody", "Animasi"],
    colors: ["#2a0a12", "#d4af6a", "#9b1d34"],
    fx: { mode: "rise", count: 12 },
    layout: "baroque",
    isNew: true,
  },
  {
    id: "pearl-arch",
    tier: "premium",
    name: "Pearl Arch",
    desc: "Putih mutiara dengan lengkung bermanik yang tergambar perlahan, ranting tipis, dan kilau lembut.",
    tags: ["Minimalis", "Floral", "Animasi"],
    colors: ["#faf7f2", "#b49a72", "#f1e4e0"],
    fx: { mode: "rise", count: 12 },
    layout: "pearl",
    isNew: true,
  },
  {
    id: "royal-velvet",
    tier: "premium",
    name: "Royal Velvet",
    desc: "Tirai beludru yang terbuka, damask emas, nama berkilau foil, dan spotlight yang menyapu.",
    tags: ["Luxury", "Vintage", "Animasi"],
    colors: ["#2a0711", "#d4af6a", "#f6e3a8"],
    fx: { mode: "rise", count: 14 },
    layout: "curtain",
    isNew: true,
  },
  {
    id: "aurora-glass",
    tier: "premium",
    name: "Aurora Glass",
    desc: "Latar aurora yang bergerak, panel kaca transparan, dan bokeh yang melayang.",
    tags: ["Modern", "Dark & moody", "Animasi"],
    colors: ["#0b1026", "#5eead4", "#a78bfa"],
    fx: { mode: "rise", count: 12 },
    layout: "aurora",
    isNew: true,
  },
  {
    id: "golden-botanical",
    tier: "premium",
    name: "Golden Botanical",
    desc: "Kertas ivory bernuansa cat air, bingkai lengkung, ranting emas yang bergoyang.",
    tags: ["Floral", "Elegan", "Animasi"],
    colors: ["#fbf7ec", "#b8913a", "#8aa27b"],
    fx: { mode: "fall", count: 10 },
    layout: "botanical",
    isNew: true,
  },

  // --------------------------- HEMAT ---------------------------
  {
    id: "classic",
    tier: "hemat",
    name: "Classic Coklat",
    desc: "Hangat dan bersih, cocok untuk berbagai jenis acara.",
    tags: ["Elegan", "Minimalis"],
    colors: ["#b08968", "#faf6f0", "#3b2f2f"],
    fx: null,
  },
  {
    id: "burgundy",
    tier: "hemat",
    name: "Burgundy Vintage",
    desc: "Marun pekat, krem kertas tua, dan emas antik dengan bingkai ganda.",
    tags: ["Vintage", "Elegan", "Dark & moody", "Animasi"],
    colors: ["#6d1a2c", "#f3e8d6", "#b8975a"],
    fx: { mode: "fall", count: 10 },
  },
  {
    id: "floral-blush",
    tier: "hemat",
    name: "Floral Blush",
    desc: "Merah muda lembut dan hijau sage, bingkai lengkung, kelopak bunga berjatuhan.",
    tags: ["Floral", "Elegan", "Animasi"],
    colors: ["#c06a7d", "#fdf3f1", "#8ea88f"],
    fx: { mode: "fall", count: 12 },
  },
  {
    id: "emerald-gold",
    tier: "hemat",
    name: "Emerald Gold",
    desc: "Hijau zamrud tua dengan emas mewah dan nama berkilau.",
    tags: ["Luxury", "Dark & moody", "Animasi"],
    colors: ["#10312a", "#d4af6a", "#efe6cf"],
    fx: { mode: "twinkle", count: 16, shimmer: true },
  },
  {
    id: "midnight-stars",
    tier: "hemat",
    name: "Midnight Stars",
    desc: "Biru malam bertabur bintang yang berkelip, nuansa modern dan romantis.",
    tags: ["Modern", "Dark & moody", "Animasi"],
    colors: ["#0e1430", "#c7d0ff", "#ffffff"],
    fx: { mode: "twinkle", count: 26, shimmer: true },
  },
  {
    id: "minimal-white",
    tier: "hemat",
    name: "Minimal Putih",
    desc: "Putih bersih, garis tipis, dan huruf modern. Tenang dan rapi.",
    tags: ["Minimalis", "Modern"],
    colors: ["#ffffff", "#1f1f1f", "#f1efe9"],
    fx: null,
  },
  {
    id: "rustic-sage",
    tier: "hemat",
    name: "Rustic Sage",
    desc: "Hijau sage dan kertas kraft dengan tulisan tangan, daun berguguran.",
    tags: ["Rustic", "Floral", "Animasi"],
    colors: ["#6b7f5a", "#f3efe4", "#a4885a"],
    fx: { mode: "fall", count: 10 },
  },
  {
    id: "rose-gold",
    tier: "hemat",
    name: "Rose Gold Hearts",
    desc: "Rose gold berkilau dengan hati kecil yang melayang naik.",
    tags: ["Romantis", "Elegan", "Animasi"],
    colors: ["#b76e79", "#fbefec", "#f6d6cf"],
    fx: { mode: "rise", count: 14, shimmer: true },
  },
  {
    id: "minimal-dark-red",
    tier: "hemat",
    name: "Minimal Dark Red",
    desc: "Minimalis gelap dengan aksen merah, huruf bersih, galeri yang bisa dibuka layar penuh.",
    tags: ["Minimalis", "Dark & moody", "Modern", "Animasi"],
    colors: ["#190a0d", "#e0485a", "#f0e2df"],
    fx: { mode: "twinkle", count: 8 },
  },
  {
    id: "minimal-noir",
    tier: "hemat",
    name: "Minimal Noir",
    desc: "Hitam dan putih yang tegas dengan garis tipis, kesan editorial.",
    tags: ["Minimalis", "Modern", "Dark & moody"],
    colors: ["#0d0d0d", "#ffffff", "#ededed"],
    fx: null,
  },
  {
    id: "minimal-terracotta",
    tier: "hemat",
    name: "Minimal Terracotta",
    desc: "Krem hangat dan terakota, tenang dan berkelas.",
    tags: ["Minimalis", "Rustic", "Modern"],
    colors: ["#faf4ee", "#b5593c", "#f0e2d6"],
    fx: null,
  },
];

export const TIER_LABEL = { hemat: "Normal", premium: "Premium" };

export function getTheme(id) {
  return THEMES.find((t) => t.id === id);
}

export function isPremiumTheme(id) {
  return getTheme(id)?.tier === "premium";
}

export function resolveTheme(id) {
  return getTheme(id) ? id : "classic";
}
