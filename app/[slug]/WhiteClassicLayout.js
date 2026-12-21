import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import WhiteCarousel from "./WhiteCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { ClassicDefs, CornerOrn, Sprig, Rule, OvalOrn, Monogram } from "./ClassicArt";

// Tema White Classic. Semua teks, foto, tanggal, lokasi, dan rekening berasal dari data undangan.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Title({ eyebrow, children }) {
  return (
    <div className="wc-title">
      {eyebrow && <p className="wc-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <Sprig className="wc-title-sprig" />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="wc-opening-copy">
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

// kalender bulan acara (zona waktu Jakarta supaya server dan browser sama)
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
    <div className="wc-cal" aria-label="Kalender tanggal acara">
      <div className="wc-cal-month">{title}<small>{year}</small></div>
      <div className="wc-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

function Person({ photo, initial, role, name, parents, parentLabel, flip }) {
  return (
    <article className={`wc-person${flip ? " flip" : ""}`}>
      <div className="wc-person-photo" data-par="0.03">
        <div className="wc-person-oval" style={photo ? { backgroundImage: `url(${photo.photo_url})` } : undefined}>
          {!photo && <span>{initial}</span>}
        </div>
      </div>
      <div className="wc-person-text">
        <small>{role}</small>
        <h3>{name}</h3>
        {parents && <p>{parentLabel}<br /><strong>{parents}</strong></p>}
      </div>
    </article>
  );
}

export default function WhiteClassicLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const coverPhoto = inv.cover_photo_url || photos?.[0]?.photo_url;
  const gInit = (inv.groom_name || "").trim().charAt(0).toUpperCase();
  const bInit = (inv.bride_name || "").trim().charAt(0).toUpperCase();
  const bank = inv.gift_bank_name || inv.bank_name;
  const account = inv.gift_account_number || inv.bank_account;
  const owner = inv.gift_account_name || inv.bank_account_name;
  const qr = inv.gift_qr_url || inv.qr_code_url;
  const giftAddress = inv.gift_address;
  const hasGift = !!(bank || account || owner || qr || giftAddress);
  const dress = inv.dress_code;
  const story = quoteLines.slice(0, 8);

  return (
    <div className="wc">
      <ClassicDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="wc-cover">
        <div className="wc-sheet l" aria-hidden="true" />
        <div className="wc-sheet r" aria-hidden="true" />
        <div className="wc-sheet-seal" aria-hidden="true"><Monogram a={gInit} b={bInit} /></div>
        <CornerOrn className="wc-c tl" />
        <CornerOrn className="wc-c tr" />
        <CornerOrn className="wc-c bl" />
        <CornerOrn className="wc-c br" />
        <Monogram a={gInit} b={bInit} className="wc-cover-mono" />
        <p className="wc-kicker">THE WEDDING OF</p>
        <div className="wc-oval-wrap">
          <div className="wc-oval-photo" style={coverPhoto ? { backgroundImage: `url(${coverPhoto})` } : undefined}>
            {!coverPhoto && <span>{gInit} &amp; {bInit}</span>}
          </div>
          <OvalOrn className="wc-oval-art" />
        </div>
        <h1 className="wc-names">
          <span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span>
        </h1>
        <p className="wc-date">{dateLabel} WIB</p>
        {guestName && (
          <div className="wc-guest">
            <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
            <strong>{guestName}</strong>
          </div>
        )}
        <OpenButton target="wc-content" />
      </header>

      <main id="wc-content">
        {/* ============ OPENING ============ */}
        <section className="wc-sec wc-open">
          <Rule className="wc-rule" />
          <p className="wc-eyebrow">DENGAN PENUH SYUKUR</p>
          <h2 className="wc-display">Undangan Pernikahan</h2>
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="wc-quote">{quoteLines[0]}</blockquote>}
          <Rule className="wc-rule" />
        </section>

        {/* ============ MEMPELAI (zig-zag editorial) ============ */}
        <section className="wc-sec wc-couple" id="mempelai">
          <Title eyebrow="THE BRIDE & GROOM">Mempelai</Title>
          <Person photo={photos?.[1]} initial={gInit} role="Mempelai Pria" name={inv.groom_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="wc-amp" aria-hidden="true">&amp;</div>
          <Person photo={photos?.[2]} initial={bInit} role="Mempelai Wanita" name={inv.bride_name} parents={inv.bride_parents} parentLabel="Putri dari" flip />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="wc-sec wc-count">
          <p className="wc-eyebrow">SAVE THE DATE</p>
          <h2 className="wc-display small">Menuju Hari Bahagia</h2>
          <Countdown target={inv.event_date} />
          <p className="wc-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="wc-sec wc-story">
            <Title eyebrow="OUR LOVE STORY">Kisah Cinta Kami</Title>
            <ol className="wc-chapters">
              {story.map((line, i) => (
                <li key={i}>
                  <span className="wc-roman" aria-hidden="true">{ROMAN[i]}</span>
                  <p>{line}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="wc-sec wc-gallery" id="galeri">
            <Title eyebrow="THE WEDDING GALLERY">Momen Berharga</Title>
            <WhiteCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="wc-sec wc-calsec">
          <p className="wc-eyebrow">MARK THE DATE</p>
          <h2 className="wc-display small">Wedding Calendar</h2>
          <Calendar date={inv.event_date} />
          <p className="wc-note">Kami menantikan kehadiran dan doa restu Anda.</p>
        </section>

        {/* ============ ACARA ============ */}
        <section className="wc-sec wc-event" id="acara">
          <Title eyebrow="THE CELEBRATION">Akad &amp; Resepsi</Title>
          <div className="wc-event-date">
            <span className="side">{evParts.hari}</span>
            <strong>{evParts.tgl}</strong>
            <span className="side">{evParts.bulan}</span>
          </div>
          <div className="wc-event-info">
            <div><small>PUKUL</small><b>{evParts.jam} WIB</b></div>
            <div className="sep" aria-hidden="true" />
            <div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b></div>
          </div>
          {inv.venue_address && <p className="wc-addr">{inv.venue_address}</p>}
        </section>

        {/* ============ PETA ============ */}
        {(inv.maps_embed_url || inv.maps_url) && (
          <section className="wc-sec wc-map">
            <Title eyebrow="ARAH MENUJU ACARA">Lokasi</Title>
            {inv.maps_embed_url && (
              <div className="wc-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
            )}
            {inv.maps_url && <a className="wc-btn" href={inv.maps_url} target="_blank" rel="noreferrer">BUKA GOOGLE MAPS</a>}
          </section>
        )}

        {/* ============ DRESS CODE (jika ada) ============ */}
        {dress && (
          <section className="wc-sec wc-dress">
            <p className="wc-eyebrow">WEDDING ETIQUETTE</p>
            <h2 className="wc-display small">Dress Code</h2>
            <p className="wc-dress-text">{dress}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="wc-sec wc-rsvp" id="rsvp">
          <Title eyebrow="KONFIRMASI KEHADIRAN">RSVP</Title>
          <p className="wc-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="wc-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {/* ============ WISHES ============ */}
        {wishes?.length > 0 && (
          <section className="wc-sec wc-wishes-sec">
            <Title eyebrow="WITH LOVE">Wedding Wishes</Title>
            <div className="wc-wishes wishes">
              {wishes.map((w) => (
                <article key={w.id}>
                  <p>&ldquo;{w.message}&rdquo;</p>
                  <footer><strong>{w.guest_name}</strong><small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small></footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============ HADIAH (jika ada) ============ */}
        {hasGift && (
          <section className="wc-sec wc-gift">
            <Title eyebrow="TANDA KASIH">Wedding Gift</Title>
            <p className="wc-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="wc-bankcard">
                <span className="chip" aria-hidden="true" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="wc-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="wc-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="wc-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="wc-sec wc-close">
          <div className="wc-close-mono" data-par="-0.04"><Monogram a={gInit} b={bInit} /></div>
          <p className="wc-eyebrow">TERIMA KASIH</p>
          <h2 className="wc-display">Sampai Jumpa di Hari Bahagia</h2>
          <p className="wc-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
          <p className="wc-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
          <Sprig className="wc-close-sprig" />
        </section>
      </main>
    </div>
  );
}
