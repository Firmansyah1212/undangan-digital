import "./landing.css";
import { SITE, waLink } from "@/lib/site";

const FEATURES = [
  { ic: "💌", t: "Nama tamu di link", d: "Setiap tamu melihat namanya sendiri di cover undangan, terasa lebih personal." },
  { ic: "✅", t: "RSVP & ucapan", d: "Tamu konfirmasi hadir dan menulis doa. Semua tercatat rapi dan bisa kamu lihat kapan saja." },
  { ic: "🖼️", t: "Galeri foto", d: "Tampilkan foto prewedding dan momen spesial dalam galeri yang ringan dibuka." },
  { ic: "🎵", t: "Musik latar", d: "Putar lagu pilihan pasangan agar suasana undangan makin hidup." },
  { ic: "⏳", t: "Countdown & peta", d: "Hitung mundur menuju hari H dan tombol langsung ke Google Maps." },
  { ic: "📊", t: "Rekap tamu hadir", d: "Lihat jumlah tamu yang hadir, tidak hadir, dan belum pasti. Bisa diunduh ke Excel." },
];

const STEPS = [
  { t: "Pilih paket", d: "Hubungi kami lewat WhatsApp dan pilih paket yang sesuai kebutuhanmu." },
  { t: "Kirim data & foto", d: "Kirim nama mempelai, tanggal, lokasi, foto, dan lagu favoritmu. Kami yang menyiapkannya." },
  { t: "Bagikan ke tamu", d: "Terima link undangan, lalu kirim ke tamu lewat WhatsApp, lengkap dengan nama masing-masing." },
];

export default function Home() {
  return (
    <div className="ld">
      <header className="ld-nav">
        <a href="#" className="ld-brand"><i>♥</i> {SITE.brand}</a>
        <nav className="ld-links">
          <a href="#fitur">Fitur</a>
          <a href="#cara">Cara pesan</a>
          <a href="#harga">Harga</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="ld-btn ld-btn-primary ld-btn-sm" href={waLink()} target="_blank" rel="noreferrer">
          Pesan via WhatsApp
        </a>
      </header>

      <section className="ld-hero">
        <div>
          <span className="ld-eyebrow">Undangan pernikahan digital</span>
          <h1>
            Undangan <em>digital</em> yang elegan, mudah dibagikan lewat WhatsApp
          </h1>
          <p className="ld-lead">
            Dari konfirmasi kehadiran sampai ucapan dan doa, semuanya terkumpul di satu link
            undangan yang cantik di layar ponsel tamu.
          </p>
          <div className="ld-cta">
            <a className="ld-btn ld-btn-primary" href={waLink()} target="_blank" rel="noreferrer">
              Pesan sekarang →
            </a>
            <a className="ld-btn ld-btn-ghost" href={`/${SITE.demoSlug}?to=Tamu%20Undangan`} target="_blank" rel="noreferrer">
              Lihat contoh
            </a>
          </div>
          <div className="ld-proof">
            <span>RSVP otomatis</span>
            <span>Tanpa install aplikasi</span>
            <span>Nama tamu personal</span>
          </div>
        </div>
        <div className="ld-phone-wrap">
          <div className="ld-phone">
            <iframe src={`/${SITE.demoSlug}?to=Tamu%20Undangan`} title="Contoh undangan digital" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="ld-sec" id="fitur">
        <h2>Semua yang dibutuhkan undangan modern</h2>
        <p className="ld-sub">Fitur lengkap tanpa ribet, dirancang supaya tamu mudah membuka dan kamu mudah memantau.</p>
        <div className="ld-grid3">
          {FEATURES.map((f) => (
            <div className="ld-card" key={f.t}>
              <div className="ic">{f.ic}</div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ld-sec" id="cara">
        <h2>Cara pesan</h2>
        <p className="ld-sub">Tiga langkah sederhana sampai undanganmu siap disebar.</p>
        <div className="ld-grid3">
          {STEPS.map((s, i) => (
            <div className="ld-card ld-step" key={s.t}>
              <div className="num">0{i + 1}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ld-sec" id="harga">
        <h2>Pilih paket</h2>
        <p className="ld-sub">Harga transparan, tanpa biaya tersembunyi.</p>
        <div className="ld-grid3">
          {SITE.packages.map((p) => (
            <div className={`ld-card ld-price${p.highlight ? " hl" : ""}`} key={p.name}>
              {p.highlight && <span className="tag">Terlaris</span>}
              <h3>{p.name}</h3>
              <p>{p.note}</p>
              <div className="amount">{p.price}</div>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a
                className={`ld-btn ${p.highlight ? "ld-btn-primary" : "ld-btn-ghost"}`}
                href={waLink(`Halo, saya mau pesan paket ${p.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                Pilih {p.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="ld-sec" id="faq">
        <h2>Pertanyaan umum</h2>
        <p className="ld-sub">Belum menemukan jawabannya? Tanya langsung lewat WhatsApp.</p>
        <div className="ld-faq">
          {SITE.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ld-band">
        <h2>Siap membuat undangan impianmu?</h2>
        <p>Ceritakan acaramu, kami bantu wujudkan.</p>
        <a className="ld-btn" href={waLink()} target="_blank" rel="noreferrer">Chat via WhatsApp →</a>
      </section>

      <footer className="ld-foot">© {new Date().getFullYear()} {SITE.brand}</footer>
    </div>
  );
}
