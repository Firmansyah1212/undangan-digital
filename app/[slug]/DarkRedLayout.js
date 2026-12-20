import Countdown from "./Countdown";
import Gallery from "./Gallery";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return <div className="dr-opening-copy">{blocks.map((b, i) => b.type === "ar"
    ? <p key={i} className="ar" dir="rtl" lang="ar">{b.text}</p>
    : <p key={i} className={b.type}>{b.text}</p>)}</div>;
}

function MiniCalendar({ date }) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = d.getMonth();
  const first = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  return <div className="dr-calendar" aria-label="Kalender tanggal acara">
    <div className="dr-calendar-head">{new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(d)}</div>
    <div className="dr-calendar-grid">
      {["S", "S", "R", "K", "J", "S", "M"].map((x, i) => <b key={`w${i}`}>{x}</b>)}
      {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
      {Array.from({ length: days }, (_, i) => <span className={i + 1 === d.getDate() ? "active" : ""} key={i}>{i + 1}</span>)}
    </div>
  </div>;
}

function FloralDivider() { return <div className="dr-floral-divider" aria-hidden="true"><span>✿</span><i>◆</i><span>✿</span></div>; }

function Couple({ inv }) {
  return <section className="dr-couple" id="mempelai">
    <p className="dr-eyebrow">DENGAN PENUH CINTA</p><h2>Dua Hati, Satu Janji</h2>
    <div className="dr-couple-names">
      <article><span>{inv.groom_name?.trim().charAt(0)}</span><h3>{inv.groom_name}</h3>{inv.groom_parents && <p>Putra dari<br /><strong>{inv.groom_parents}</strong></p>}</article>
      <b>&amp;</b>
      <article><span>{inv.bride_name?.trim().charAt(0)}</span><h3>{inv.bride_name}</h3>{inv.bride_parents && <p>Putri dari<br /><strong>{inv.bride_parents}</strong></p>}</article>
    </div>
  </section>;
}

function EventPanel({ inv, evParts }) {
  return <section className="dr-panel dr-event" id="acara">
    <p className="dr-eyebrow">SAVE THE DATE</p><h2>Hari Bahagia Kami</h2>
    <p className="dr-event-day">{evParts.hari}</p>
    <div className="dr-event-date"><strong>{evParts.tgl}</strong><span>{evParts.bulan}</span></div>
    <div className="dr-event-time"><span>PUKUL</span><strong>{evParts.jam} WIB</strong></div>
    <div className="dr-panel-rule" />
    <h3>{inv.venue_name || "Tempat Acara"}</h3><p className="dr-address">{inv.venue_address}</p>
    <div className="dr-count-label">MENUJU HARI BAHAGIA</div><Countdown target={inv.event_date} />
  </section>;
}

function GallerySection({ photos }) {
  if (!photos?.length) return null;
  return <section className="dr-gallery" id="galeri"><p className="dr-eyebrow">MOMEN BERHARGA</p><h2>Galeri Kami</h2><FloralDivider /><Gallery photos={photos} /></section>;
}

function LocationSection({ inv }) {
  if (!inv.maps_embed_url && !inv.maps_url) return null;
  return <section className="dr-location"><p className="dr-eyebrow">ARAH MENUJU ACARA</p><h2>Temukan Lokasi</h2>
    {inv.maps_embed_url && <iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" />}
    {inv.maps_url && <a className="dr-button" href={inv.maps_url} target="_blank" rel="noreferrer">BUKA GOOGLE MAPS ↗</a>}
  </section>;
}

function RsvpSection({ inv, guestName, wishes }) {
  return <section className="dr-rsvp" id="rsvp"><p className="dr-eyebrow">KONFIRMASI KEHADIRAN</p><h2>Mohon Doa &amp; Restu</h2>
    <p className="dr-rsvp-intro">Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
    <div className="dr-form-card"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
    <div className="dr-wishes"><h3>Ucapan &amp; Doa</h3>{wishes.map(w => <article key={w.id}><strong>{w.guest_name}</strong><small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small><p>{w.message}</p></article>)}</div>
  </section>;
}

function GiftSection({ inv }) {
  const bank = inv.gift_bank_name || inv.bank_name;
  const account = inv.gift_account_number || inv.bank_account;
  const owner = inv.gift_account_name || inv.bank_account_name;
  const qr = inv.gift_qr_url || inv.qr_code_url;
  const address = inv.gift_address;
  return <section className="dr-gift"><p className="dr-eyebrow">TANDA KASIH</p><h2>Hadiah Pernikahan</h2>
    <p>Doa restu Anda merupakan hadiah terindah bagi kami. Apabila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
    {(bank || account || owner) && <div className="dr-bank-card"><small>REKENING</small><strong>{bank || "Transfer"}</strong>{account && <b>{account}</b>}{owner && <span>a.n. {owner}</span>}</div>}
    {qr && <img className="dr-gift-qr" src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />}
    {address && <p className="dr-gift-address">Alamat pengiriman: {address}</p>}
  </section>;
}

function InfoSection({ inv, evParts }) {
  return <section className="dr-info"><p className="dr-eyebrow">INFORMASI</p><h2>Catatan untuk Tamu</h2>
    <details><summary>Kapan acara berlangsung?</summary><p>{evParts.hari}, {evParts.tgl} {evParts.bulan}, pukul {evParts.jam} WIB.</p></details>
    <details><summary>Di mana acara diselenggarakan?</summary><p>{inv.venue_name || "Tempat acara"}{inv.venue_address ? `, ${inv.venue_address}` : ""}.</p></details>
    <details><summary>Bagaimana mengonfirmasi kehadiran?</summary><p>Silakan isi formulir RSVP pada undangan ini agar konfirmasi dan ucapan Anda dapat kami terima.</p></details>
  </section>;
}

export default function DarkRedLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const coverPhoto = inv.cover_photo_url || photos?.[0]?.photo_url;
  return <div className="dark-red-layout">
    <header className="dr-cover">
      <div className="dr-cover-kicker">THE WEDDING OF</div>
      <div className="dr-envelope">
        <div className="dr-cover-photo" style={coverPhoto ? { backgroundImage: `url(${coverPhoto})` } : undefined}>
          {!coverPhoto && <span>{inv.groom_name} &amp; {inv.bride_name}</span>}
        </div>
        <div className="dr-wax-seal">♥</div>
      </div>
      <div className="dr-cover-names"><h1>{inv.groom_name}<i>&amp;</i>{inv.bride_name}</h1><p>{dateLabel} WIB</p></div>
      {guestName && <div className="dr-guest">Kepada Yth.<strong>{guestName}</strong></div>}
      <OpenButton target="dr-content" />
      <div className="dr-scroll-hint">GULIR KE BAWAH <span>↓</span></div>
    </header>
    <main id="dr-content">
      <section className="dr-panel dr-opening"><p className="dr-eyebrow">BISMILLAHIRRAHMANIRRAHIM</p><Opening blocks={openingBlocks} />
        <FloralDivider /><p className="dr-quote">{quoteLines.join(" ")}</p>
      </section>
      <Couple inv={inv} />
      <EventPanel inv={inv} evParts={evParts} />
      <GallerySection photos={photos} />
      <section className="dr-calendar-section"><p className="dr-eyebrow">CATAT TANGGALNYA</p><h2>Save the Date</h2><MiniCalendar date={inv.event_date} /><p className="dr-calendar-note">Kami menantikan kehadiran dan doa restu Anda.</p></section>
      <LocationSection inv={inv} />
      <section className="dr-panel dr-detail"><p className="dr-eyebrow">DETAIL PERJALANAN</p><h2>Hari Istimewa</h2><div className="dr-detail-line"><span>HARI / TANGGAL</span><strong>{evParts.hari}, {evParts.tgl} {evParts.bulan}</strong></div><div className="dr-detail-line"><span>WAKTU</span><strong>{evParts.jam} WIB</strong></div><div className="dr-detail-line"><span>TEMPAT</span><strong>{inv.venue_name}</strong></div><div className="dr-detail-line"><span>ALAMAT</span><strong>{inv.venue_address}</strong></div></section>
      <InfoSection inv={inv} evParts={evParts} />
      <RsvpSection inv={inv} guestName={guestName} wishes={wishes} />
      <GiftSection inv={inv} />
    </main>
    <footer className="dr-footer"><FloralDivider /><p>{quoteLines?.[0] || "Merupakan kebahagiaan bagi kami untuk berbagi hari istimewa ini bersama Anda."}</p><strong>{inv.groom_name} <i>&amp;</i> {inv.bride_name}</strong><small>TERIMA KASIH ATAS DOA DAN RESTU ANDA</small></footer>
  </div>;
}
