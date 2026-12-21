import "../catalog.css";
import { SITE, waLink } from "@/lib/site";

// Kartu tema dengan pratinjau langsung dari undangan contoh (SITE.demoSlug)
// yang ditampilkan dengan tema tersebut lewat ?theme=<id>.
export default function ThemeCard({ theme, demoSlug }) {
  const full = `/${demoSlug || SITE.demoSlug}?theme=${theme.id}&to=Tamu%20Undangan`;
  const thumb = `${full}&preview=1`; // thumbnail tanpa tirai pembuka

  const order = `Halo, saya mau pesan undangan digital dengan tema ${theme.name}. Boleh info harga dan prosesnya?`;

  return (
    <article className="ld-theme">
      <a className="ld-theme-thumb" href={full} target="_blank" rel="noreferrer" aria-label={`Lihat contoh tema ${theme.name}`}>
        {theme.isNew && <span className="ld-theme-new">Baru</span>}
        <div className="ld-theme-frame">
          <iframe src={thumb} title={`Pratinjau ${theme.name}`} loading="lazy" tabIndex={-1} />
        </div>
      </a>
      <h3>{theme.name}</h3>
      <p className="ld-theme-desc">{theme.desc}</p>
      <div className="ld-tags">
        {theme.tags.map((t) => (
          <span className="ld-tag" key={t}>{t}</span>
        ))}
      </div>
      <div className="ld-swatches">
        {theme.colors.map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </div>
      <div className="ld-theme-actions">
        <a className="ld-btn ld-btn-ghost ld-btn-sm" href={full} target="_blank" rel="noreferrer">
          Lihat contoh
        </a>
        <a className="ld-btn ld-btn-primary ld-btn-sm" href={waLink(order)} target="_blank" rel="noreferrer">
          Pesan tema ini
        </a>
      </div>
    </article>
  );
}
