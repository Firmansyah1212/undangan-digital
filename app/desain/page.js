import "../landing.css";
import "../catalog.css";
import SiteNav from "@/app/_components/SiteNav";
import Catalog from "./Catalog";
import { THEMES } from "@/lib/themes";
import { SITE, waLink } from "@/lib/site";
import { getDemoSlug } from "@/lib/demo";

export const revalidate = 30;

export const metadata = { title: `Katalog desain | ${SITE.brand}` };

export default async function DesainPage() {
  const demoSlug = await getDemoSlug();
  return (
    <div className="ld">
      <SiteNav />

      <section className="ld-sec" style={{ paddingTop: 56 }}>
        <h2>Desain undangan</h2>
        <p className="ld-sub">
          Klik gambar atau &quot;Lihat contoh&quot; untuk membuka undangan sungguhan, lalu pilih tema yang paling cocok.
        </p>
        <Catalog themes={THEMES} demoSlug={demoSlug} />
      </section>

      <section className="ld-band">
        <h2>Belum menemukan yang cocok?</h2>
        <p>Ceritakan gaya yang kamu inginkan, kami bantu sesuaikan.</p>
        <a className="ld-btn" href={waLink("Halo, saya ingin konsultasi desain undangan.")} target="_blank" rel="noreferrer">
          Konsultasi via WhatsApp →
        </a>
      </section>

      <footer className="ld-foot">© {new Date().getFullYear()} {SITE.brand}</footer>
    </div>
  );
}
