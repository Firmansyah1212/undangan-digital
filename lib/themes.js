// Daftar tema undangan. id harus sama dengan nama kelas CSS: .theme-<id> (lihat app/themes.css).
//
// Untuk menambah tema baru:
//   1) tambah objek di sini
//   2) tambah blok variabel .theme-<id> { ... } di app/themes.css (salin dari tema lain, ubah warnanya)
//
// fx.mode   : "fall" (jatuh), "rise" (naik), "twinkle" (berkelip di tempat), atau kosong = tanpa partikel
// fx.count  : jumlah partikel
// fx.shimmer: nama mempelai berkilau
// Bentuk partikel (--p-glyph) dan warnanya (--p-color) diatur di CSS tema.
export const THEMES = [
  {
    id: "classic",
    name: "Classic Coklat",
    desc: "Hangat dan bersih, cocok untuk berbagai jenis acara.",
    tags: ["Elegan", "Minimalis"],
    colors: ["#b08968", "#faf6f0", "#3b2f2f"],
    fx: null,
  },
  {
    id: "burgundy",
    name: "Burgundy Vintage",
    desc: "Marun pekat, krem kertas tua, dan emas antik dengan bingkai ganda.",
    tags: ["Vintage", "Elegan", "Dark & moody", "Animasi"],
    colors: ["#6d1a2c", "#f3e8d6", "#b8975a"],
    fx: { mode: "fall", count: 10 },
  },
  {
    id: "floral-blush",
    name: "Floral Blush",
    desc: "Merah muda lembut dan hijau sage, bingkai lengkung, kelopak bunga berjatuhan.",
    tags: ["Floral", "Elegan", "Animasi"],
    colors: ["#c06a7d", "#fdf3f1", "#8ea88f"],
    fx: { mode: "fall", count: 12 },
    isNew: true,
  },
  {
    id: "emerald-gold",
    name: "Emerald Gold",
    desc: "Hijau zamrud tua dengan emas mewah dan nama berkilau.",
    tags: ["Luxury", "Dark & moody", "Animasi"],
    colors: ["#10312a", "#d4af6a", "#efe6cf"],
    fx: { mode: "twinkle", count: 16, shimmer: true },
    isNew: true,
  },
  {
    id: "midnight-stars",
    name: "Midnight Stars",
    desc: "Biru malam bertabur bintang yang berkelip, nuansa modern dan romantis.",
    tags: ["Modern", "Dark & moody", "Animasi"],
    colors: ["#0e1430", "#c7d0ff", "#ffffff"],
    fx: { mode: "twinkle", count: 26, shimmer: true },
    isNew: true,
  },
  {
    id: "minimal-white",
    name: "Minimal Putih",
    desc: "Putih bersih, garis tipis, dan huruf modern. Tenang dan rapi.",
    tags: ["Minimalis", "Modern"],
    colors: ["#ffffff", "#1f1f1f", "#f1efe9"],
    fx: null,
    isNew: true,
  },
  {
    id: "rustic-sage",
    name: "Rustic Sage",
    desc: "Hijau sage dan kertas kraft dengan tulisan tangan, daun berguguran.",
    tags: ["Rustic", "Floral", "Animasi"],
    colors: ["#6b7f5a", "#f3efe4", "#a4885a"],
    fx: { mode: "fall", count: 10 },
    isNew: true,
  },
  {
    id: "rose-gold",
    name: "Rose Gold Hearts",
    desc: "Rose gold berkilau dengan hati kecil yang melayang naik.",
    tags: ["Romantis", "Elegan", "Animasi"],
    colors: ["#b76e79", "#fbefec", "#f6d6cf"],
    fx: { mode: "rise", count: 14, shimmer: true },
    isNew: true,
  },
  {
    id: "minimal-dark-red",
    name: "Minimal Dark Red",
    desc: "Minimalis gelap dengan aksen merah, huruf bersih, galeri yang bisa dibuka layar penuh.",
    tags: ["Minimalis", "Dark & moody", "Modern", "Animasi"],
    colors: ["#190a0d", "#e0485a", "#f0e2df"],
    fx: { mode: "twinkle", count: 8 },
    isNew: true,
  },
  {
    id: "minimal-noir",
    name: "Minimal Noir",
    desc: "Hitam dan putih yang tegas dengan garis tipis, kesan editorial.",
    tags: ["Minimalis", "Modern", "Dark & moody"],
    colors: ["#0d0d0d", "#ffffff", "#ededed"],
    fx: null,
    isNew: true,
  },
  {
    id: "minimal-terracotta",
    name: "Minimal Terracotta",
    desc: "Krem hangat dan terakota, tenang dan berkelas.",
    tags: ["Minimalis", "Rustic", "Modern"],
    colors: ["#faf4ee", "#b5593c", "#f0e2d6"],
    fx: null,
    isNew: true,
  },
];

export function resolveTheme(id) {
  return THEMES.some((t) => t.id === id) ? id : "classic";
}
