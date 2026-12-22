import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import BlueCarousel from "./BlueCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { BlueDefs, BlueCluster, BlueSide, BlueSpray, Waves, ArchOrn, WaveLine, BlueMono } from "./BlueArt";

// Tema Blue Serenity (Elegant Coastal Wedding). Semua data berasal dari undangan: foto cover dari
// cover_photo_url, foto mempelai dari groom_photo_url / bride_photo_url (kolom terpisah di database).
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

// tepi bergelombang di awal section (warna = warna akhir section sebelumnya)
function Edge({ c }) {
  return (
    <svg className="bs-edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" focusable="false" style={{ color: c }}>
      <path d="M0,0 H1440 V26 C1260,64 1080,0 900,30 S540,66 360,30 S90,6 0,34Z" fill="currentColor" />
    </svg>
  );
}

function Head({ eyebrow, children, light }) {
  return (
    <div className={`bs-head${light ? " light" : ""}`}>
      {eyebrow && <p className="bs-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <WaveLine className="bs-head-line" />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="bs-opening-copy">
      {blocks.map((b, i) =>
        b.type === "ar" ? (
          <p key={i} className="ar" dir="rtl" lang="ar">{b.text}</p>
        ) : (
          <p key={i} className={b.type}>{b.text}</p>
        )
      )}
    </div>
  );
}

function Calendar({ date }) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(date));
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  const year = get("year");
  const month = get("month") - 1;
  const day = get("day");
  const first = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const title = new Intl.DateTimeFormat("id-ID", { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(year, month, 1)));
  return (
    <div className="bs-cal" aria-label="Kalender tanggal acara">
      <div className="bs-cal-month">{title}<small>{year}</small></div>
      <WaveLine className="bs-cal-line" />
      <div className="bs-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Profil: foto SELALU tepat di atas nama masing-masing. Foto dari kolom foto mempelai; bila belum diunggah,
// bingkai menampilkan inisial (bukan foto orang lain).
function Profile({ photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className="bs-profile">
      <div className="bs-p-frame" data-par="0.03">
        <ArchOrn className="bs-p-orn" />
        <div className="bs-p-photo" style={photoUrl ? { backgroundImage: `url(${photoUrl})` } : undefined} role={photoUrl ? "img" : undefined} aria-label={photoUrl ? `Foto ${nick}` : undefined}>
          {!photoUrl && <span>{initial}</span>}
        </div>
      </div>
      <small className="bs-p-role">{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="bs-p-nick">&ldquo;{nick}&rdquo;</p>}
      {parents && <p className="bs-p-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function BlueSerenityLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const coverPhoto = inv.cover_photo_url || photos?.[0]?.photo_url;
  const gInit = (inv.groom_name || "").trim().charAt(0).toUpperCase();
  const bInit = (inv.bride_name || "").trim().charAt(0).toUpperCase();
  const bank = inv.gift_bank_name || inv.bank_name;
  const account = inv.gift_account_number || inv.bank_account;
  const owner = inv.gift_account_name || inv.bank_account_name;
  const qr = inv.gift_qr_url || inv.qr_code_url;
  const giftAddress = inv.gift_address;
  const hasGift = !!(bank || account || owner || qr || giftAddress);
  const story = quoteLines.slice(0, 8);

  return (
    <div className="bs">
      <BlueDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="bs-cover">
        <div className="bs-cover-glow" aria-hidden="true" />
        <BlueMono a={gInit} b={bInit} className="bs-cover-mono" />
        <p className="bs-kicker">THE WEDDING OF</p>
        <div className="bs-arch-wrap">
          <ArchOrn className="bs-cover-orn" />
          <div className="bs-arch-photo" style={coverPhoto ? { backgroundImage: `url(${coverPhoto})` } : undefined} role={coverPhoto ? "img" : undefined} aria-label={coverPhoto ? `Foto ${inv.groom_name} dan ${inv.bride_name}` : undefined}>
            {!coverPhoto && <span>{gInit} &amp; {bInit}</span>}
          </div>
          <div className="bs-side l" data-par="0.05"><BlueSide /></div>
          <div className="bs-side r" data-par="0.05"><BlueSide /></div>
          <div className="bs-plate">
            <h1 className="bs-names">
              <span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span>
            </h1>
            <p className="bs-date">{dateLabel} WIB</p>
          </div>
        </div>
        {guestName && (
          <div className="bs-guest">
            <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
            <strong>{guestName}</strong>
          </div>
        )}
        <OpenButton target="bs-content" />
        <Waves className="bs-cover-waves" tone="light" />
      </header>

      <main id="bs-content">
        {/* ============ OPENING ============ */}
        <section className="bs-sec bs-open">
          <div className="bs-corner tl" data-par="0.06"><BlueCluster /></div>
          <p className="bs-eyebrow">DENGAN PENUH SYUKUR</p>
          <h2 className="bs-display">Undangan Pernikahan</h2>
          <WaveLine className="bs-head-line" />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="bs-quote">{quoteLines[0]}</blockquote>}
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="bs-sec bs-couple" id="mempelai">
          <Edge c="#f7f9fb" />
          <Head eyebrow="THE BRIDE & GROOM">Mempelai</Head>
          <div className="bs-couple-grid">
            <Profile photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
            <div className="bs-amp" aria-hidden="true">&amp;</div>
            <Profile photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
          </div>
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="bs-sec bs-count">
          <Edge c="#e6eff8" />
          <p className="bs-eyebrow">SAVE THE DATE</p>
          <h2 className="bs-display light">Menuju Hari Bahagia</h2>
          <Countdown target={inv.event_date} />
          <p className="bs-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          <Waves className="bs-sec-waves" tone="dark" />
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="bs-sec bs-story">
            <Edge c="#16345c" />
            <Head eyebrow="OUR LOVE STORY">Kisah Cinta Kami</Head>
            <ol className="bs-flow">
              {story.map((line, i) => (
                <li key={i} className={i % 2 ? "r" : "l"}>
                  <span className="bs-bead" aria-hidden="true">{ROMAN[i]}</span>
                  <div><small>Chapter {ROMAN[i]}</small><p>{line}</p></div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="bs-sec bs-gallery" id="galeri">
            <Edge c="#f7f9fb" />
            <div className="bs-corner tl small" data-par="0.06"><BlueCluster /></div>
            <div className="bs-corner tr small" data-par="0.06"><BlueCluster /></div>
            <Head eyebrow="THE WEDDING GALLERY" light>Momen Berharga</Head>
            <BlueCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="bs-sec bs-calsec">
          <Edge c="#c9daee" />
          <p className="bs-eyebrow">MARK THE DATE</p>
          <h2 className="bs-display">Wedding Calendar</h2>
          <Calendar date={inv.event_date} />
          <p className="bs-note">Kami menantikan kehadiran dan doa restu Anda.</p>
        </section>

        {/* ============ ACARA ============ */}
        <section className="bs-sec bs-event" id="acara">
          <Edge c="#f3ebe0" />
          <Head eyebrow="THE CELEBRATION">Akad &amp; Resepsi</Head>
          <div className="bs-window">
            <ArchOrn className="bs-window-orn" />
            <div className="bs-window-in">
              <span>{evParts.hari}</span>
              <strong>{evParts.tgl}</strong>
              <em>{evParts.bulan}</em>
              <WaveLine className="bs-window-line" />
              <small>PUKUL</small><b>{evParts.jam} WIB</b>
            </div>
          </div>
          <div className="bs-venue">
            <small>TEMPAT</small>
            <b>{inv.venue_name || "Tempat Acara"}</b>
            {inv.venue_address && <p>{inv.venue_address}</p>}
          </div>
        </section>

        {/* ============ PETA ============ */}
        {(inv.maps_embed_url || inv.maps_url) && (
          <section className="bs-sec bs-map">
            <Edge c="#dbe8f5" />
            <Head eyebrow="ARAH MENUJU ACARA">Lokasi</Head>
            {inv.maps_embed_url && <div className="bs-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>}
            {inv.maps_url && <a className="bs-btn" href={inv.maps_url} target="_blank" rel="noreferrer">BUKA GOOGLE MAPS</a>}
          </section>
        )}

        {/* ============ DRESS CODE (jika ada) ============ */}
        {inv.dress_code && (
          <section className="bs-sec bs-dress">
            <Edge c="#f7f9fb" />
            <p className="bs-eyebrow">WEDDING ETIQUETTE</p>
            <h2 className="bs-display">Dress Code</h2>
            <p className="bs-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="bs-sec bs-rsvp" id="rsvp">
          <Edge c="#f7f9fb" />
          <Head eyebrow="KONFIRMASI KEHADIRAN" light>RSVP</Head>
          <p className="bs-note light">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="bs-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {/* ============ WISHES ============ */}
        {wishes?.length > 0 && (
          <section className="bs-sec bs-wishes-sec">
            <Edge c="#16345c" />
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="bs-wishes wishes">
              {wishes.map((w, i) => (
                <article key={w.id} className={i % 2 ? "r" : "l"}>
                  <p>{w.message}</p>
                  <footer><strong>{w.guest_name}</strong><small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small></footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============ HADIAH (jika ada) ============ */}
        {hasGift && (
          <section className="bs-sec bs-gift">
            <Edge c="#f7f9fb" />
            <Head eyebrow="TANDA KASIH">Wedding Gift</Head>
            <p className="bs-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="bs-bankcard">
                <span className="pearl" aria-hidden="true" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="bs-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="bs-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="bs-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="bs-sec bs-close">
          <Edge c="#dbe8f5" />
          <div className="bs-close-spray" data-par="-0.04"><BlueSpray /></div>
          <BlueMono a={gInit} b={bInit} className="bs-close-mono" />
          <p className="bs-eyebrow light">TERIMA KASIH</p>
          <h2 className="bs-display light">Sampai Jumpa di Hari Bahagia</h2>
          <p className="bs-note light">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
          <p className="bs-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
          <Waves className="bs-close-waves" tone="dark" />
        </section>
      </main>
    </div>
  );
}
