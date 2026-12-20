// Partikel dekoratif (kelopak, hati, bintang, dll). Bentuk dan warna diatur di CSS tema
// lewat --p-glyph dan --p-color. Server component: posisi dihitung deterministik, tanpa Math.random.

function rnd(i, k) {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export default function Particles({ mode = "fall", count = 12 }) {
  const items = Array.from({ length: count }, (_, i) => ({
    x: `${Math.round(rnd(i, 1) * 96)}%`,
    y: `${Math.round(rnd(i, 2) * 92)}%`,
    s: `${(0.8 + rnd(i, 3) * 1.1).toFixed(2)}rem`,
    d: `${(-rnd(i, 4) * 14).toFixed(1)}s`, // delay negatif: animasi sudah berjalan saat halaman dibuka
    t: `${(9 + rnd(i, 5) * 9).toFixed(1)}s`,
    w: `${Math.round((rnd(i, 6) - 0.5) * 140)}px`,
  }));

  return (
    <div className={`fx-particles fx-${mode}`} aria-hidden="true">
      {items.map((p, i) => (
        <i key={i} style={{ "--x": p.x, "--y": p.y, "--s": p.s, "--d": p.d, "--t": p.t, "--w": p.w }} />
      ))}
    </div>
  );
}
