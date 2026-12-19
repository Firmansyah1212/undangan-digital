// Daftar tema undangan. id harus sama dengan nama kelas CSS: .theme-<id> (lihat app/themes.css).
// Untuk menambah tema baru: tambah objek di sini + blok CSS .theme-<id> di app/themes.css.
export const THEMES = [
  {
    id: "classic",
    name: "Classic Coklat",
    desc: "Hangat dan bersih, cocok untuk berbagai jenis acara.",
    tags: ["Elegan", "Minimalis"],
    colors: ["#b08968", "#faf6f0", "#3b2f2f"],
  },
  {
    id: "burgundy",
    name: "Burgundy Vintage",
    desc: "Marun pekat, krem kertas tua, dan emas antik dengan bingkai ganda.",
    tags: ["Vintage", "Elegan", "Dark & moody"],
    colors: ["#6d1a2c", "#f3e8d6", "#b8975a"],
    isNew: true,
  },
];

export function resolveTheme(id) {
  return THEMES.some((t) => t.id === id) ? id : "classic";
}
