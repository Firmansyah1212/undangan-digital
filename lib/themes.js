// Daftar tema undangan. id harus sama dengan nama kelas CSS: .theme-<id> (lihat app/themes.css).
export const THEMES = [
  { id: "classic", name: "Classic Coklat" },
  { id: "burgundy", name: "Burgundy Vintage" },
];

export function resolveTheme(id) {
  return THEMES.some((t) => t.id === id) ? id : "classic";
}
