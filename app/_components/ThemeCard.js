import "../catalog.css";
import { SITE, PREMIUM_PACKAGE, waLink } from "@/lib/site";
import { TIER_LABEL } from "@/lib/themes";

// Kartu tema dengan pratinjau langsung dari undangan contoh (SITE.demoSlug)
// yang ditampilkan dengan tema tersebut lewat ?theme=<id>.
export default function ThemeCard({ theme, demoSlug }) {
  const premium = theme.tier === "premium";
  const full = `/${demoSlug || SITE.demoSlug}?theme=${theme.id}&to=Tamu%20Undangan`;
  const thumb = `${full}&preview=1`; // thumbnail tanpa tirai pembuka

  const order = premium
    ? `Halo, saya mau pesan paket ${PREMIUM_PACKAGE?.name ?? "Premium"} dengan tema ${theme.name}. Boleh info prosesnya?`
    : `Halo, saya mau pesan undangan digital dengan tema ${theme.name}. Boleh info paket dan prosesnya?`;

  return (
    <article className={`ld-theme${premium ? " prem" : ""}`}>
      <a className="ld-theme-thumb" href={full} target="_blank" rel="noreferrer" aria-label={`Lihat contoh tema ${theme.name}`}>
        {premium ? (
          <span className="ld-badge-prem">★ Premium</span>
        ) : (
          theme.isNew && <span className="ld-theme-new">Baru</span>
        )}
        <div className="ld-theme-frame">
          <iframe src={thumb} title={`Pratinjau ${theme.name}`} loading="lazy" tabIndex={-1} />
        </div>
      </a>
      <h3>{theme.name}</h3>
      <p className="ld-theme-desc">{theme.desc}</p>
      <div className="ld-tags">
        <span className={`ld-tag ${premium ? "ld-tag-prem" : ""}`}>{TIER_LABEL[theme.tier]}</span>
        {theme.tags.map((t) => (
          <span className="ld-tag" key={t}>{t}</span>
        ))}
      </div>
      <div className="ld-swatches">
        {theme.colors.map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </div>
      {premium && PREMIUM_PACKAGE && (
        <p className="ld-theme-note">Tersedia di paket {PREMIUM_PACKAGE.name} ({PREMIUM_PACKAGE.price})</p>
      )}
      <div className="ld-theme-actions">
        <a className="ld-btn ld-btn-ghost ld-btn-sm" href={full} target="_blank" rel="noreferrer">
          Lihat contoh
        </a>
        <a className="ld-btn ld-btn-primary ld-btn-sm" href={waLink(order)} target="_blank" rel="noreferrer">
          {premium ? "Pesan Premium" : "Pilih tema ini"}
        </a>
      </div>
    </article>
  );
}
