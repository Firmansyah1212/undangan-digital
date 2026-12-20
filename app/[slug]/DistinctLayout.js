import Countdown from "./Countdown";
import Gallery from "./Gallery";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return <section className="dl-opening">{blocks.map((b, i) => b.type === "ar"
    ? <p key={i} className="ar" dir="rtl" lang="ar">{b.text}</p>
    : <p key={i} className={b.type}>{b.text}</p>)}</section>;
}

function Couple({ inv }) {
  return <section className="dl-couple" id="mempelai">
    <p className="dl-eyebrow">DUA HATI, SATU CERITA</p>
    <h2>Mempelai</h2>
    <div className="dl-people">
      <article><span className="dl-initial">{inv.groom_name?.trim().charAt(0)}</span><h3>{inv.groom_name}</h3>{inv.groom_parents && <p>Putra dari<br /><strong>{inv.groom_parents}</strong></p>}</article>
      <span className="dl-amp">&amp;</span>
      <article><span className="dl-initial">{inv.bride_name?.trim().charAt(0)}</span><h3>{inv.bride_name}</h3>{inv.bride_parents && <p>Putri dari<br /><strong>{inv.bride_parents}</strong></p>}</article>
    </div>
  </section>;
}

function DateBlock({ inv, evParts }) {
  return <section className="dl-event" id="acara">
    <p className="dl-eyebrow">SAVE THE DATE</p><h2>Hari Bahagia</h2>
    <div className="dl-date-grid"><div><small>Hari</small><strong>{evParts.hari}</strong></div><div className="dl-date-main"><strong>{evParts.tgl}</strong><span>{evParts.bulan}</span></div><div><small>Waktu</small><strong>{evParts.jam} WIB</strong></div></div>
    <div className="dl-venue"><h3>{inv.venue_name}</h3><p>{inv.venue_address}</p>
      {inv.maps_embed_url && <iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" />}
      {inv.maps_url && <a className="btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
    </div>
  </section>;
}

function GalleryBlock({ photos }) {
  if (!photos?.length) return null;
  return <section className="dl-gallery" id="galeri"><p className="dl-eyebrow">MOMEN KAMI</p><h2>Galeri Cerita</h2><Gallery photos={photos} /></section>;
}

function RsvpBlock({ inv, guestName, wishes }) {
  return <section className="dl-rsvp" id="rsvp"><p className="dl-eyebrow">KONFIRMASI KEHADIRAN</p><h2>RSVP &amp; Ucapan</h2><RsvpForm slug={inv.slug} defaultName={guestName} />
    <div className="wishes">{wishes.map((w) => <article className="wish" key={w.id}><strong>{w.guest_name}</strong> <small>{w.attendance === "hadir" ? "• Hadir" : w.attendance === "tidak_hadir" ? "• Tidak hadir" : "• Belum pasti"}</small><p>{w.message}</p></article>)}</div>
  </section>;
}

function Closing({ inv, quoteLines }) {
  return <footer className="dl-footer"><p>{quoteLines?.[0] || "Merupakan suatu kehormatan dan kebahagiaan bagi kami"}</p><strong>{inv.groom_name} <i>&amp;</i> {inv.bride_name}</strong><small>Terima kasih atas doa dan restu Anda</small></footer>;
}

function Hero({ inv, guestName, dateLabel, theme }) {
  return <header className="dl-hero">
    <div className="dl-hero-photo" style={inv.cover_photo_url ? { backgroundImage: `url(${inv.cover_photo_url})` } : undefined} />
    <div className="dl-hero-content"><p className="dl-eyebrow">THE WEDDING CELEBRATION</p><span className="dl-hero-mark">{theme === "javanese-heritage" ? "ꦱꦼꦭꦩꦠ꧀" : "✦"}</span>
      <h1>{inv.groom_name}<em>&amp;</em>{inv.bride_name}</h1><p className="dl-hero-date">{dateLabel} WIB</p>
      {guestName && <div className="dl-guest">Kepada Yth.<strong>{guestName}</strong></div>}
      <OpenButton target="isi" />
    </div>
  </header>;
}

export default function DistinctLayout({ theme, inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const isMinimal = theme === "pure-minimalist";
  const isBotanical = theme === "botanical-romance";
  const isMidnight = theme === "midnight-prestige";
  const isJavanese = theme === "javanese-heritage";
  return <div className={`distinct-layout ${theme}`}>
    <nav className="dl-nav"><a href="#isi">CERITA</a><a href="#mempelai">MEMPELAI</a><a href="#acara">ACARA</a><a href="#rsvp">RSVP</a></nav>
    <Hero inv={inv} guestName={guestName} dateLabel={dateLabel} theme={theme} />
    <main id="isi">
      {isMinimal && <>
        <Opening blocks={openingBlocks} />
        <section className="dl-intro"><span>01 / OUR STORY</span><div><p>{quoteLines.join(" ")}</p><small>Dengan penuh rasa syukur, kami mengundang Anda untuk menjadi bagian dari hari istimewa kami.</small></div></section>
        <Couple inv={inv} /><DateBlock inv={inv} evParts={evParts} />
        <section className="dl-count"><span>COUNTING DOWN TO FOREVER</span><Countdown target={inv.event_date} /></section>
        <GalleryBlock photos={photos} /><RsvpBlock inv={inv} guestName={guestName} wishes={wishes} />
      </>}
      {isBotanical && <>
        <section className="dl-botanical-note"><span>❧</span><Opening blocks={openingBlocks} /><p>{quoteLines.join(" ")}</p><span>❧</span></section>
        <Couple inv={inv} /><section className="dl-count"><span>THE DAY WE HAVE BEEN WAITING FOR</span><Countdown target={inv.event_date} /></section>
        <DateBlock inv={inv} evParts={evParts} /><GalleryBlock photos={photos} /><RsvpBlock inv={inv} guestName={guestName} wishes={wishes} />
      </>}
      {isMidnight && <>
        <section className="dl-midnight-quote"><Opening blocks={openingBlocks} /><p>{quoteLines.join(" ")}</p></section>
        <section className="dl-count"><span>THE COUNTDOWN</span><Countdown target={inv.event_date} /></section>
        <Couple inv={inv} /><div className="dl-midnight-rule">✦ &nbsp; TWO SOULS, ONE JOURNEY &nbsp; ✦</div>
        <DateBlock inv={inv} evParts={evParts} /><GalleryBlock photos={photos} /><RsvpBlock inv={inv} guestName={guestName} wishes={wishes} />
      </>}
      {isJavanese && <>
        <section className="dl-jawa-opening"><Opening blocks={openingBlocks} /><p>{quoteLines.join(" ")}</p></section>
        <Couple inv={inv} /><DateBlock inv={inv} evParts={evParts} />
        <section className="dl-count"><span>NGANTOS DINTEN BAHAGIA</span><Countdown target={inv.event_date} /></section>
        <GalleryBlock photos={photos} /><RsvpBlock inv={inv} guestName={guestName} wishes={wishes} />
      </>}
    </main>
    <Closing inv={inv} quoteLines={quoteLines} />
  </div>;
}
