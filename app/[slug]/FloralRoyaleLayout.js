import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import FloralCarousel from "./FloralCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import {
  FloralDefs,
  FloralSpray,
  FloralCorner,
  FloralGarland,
  FloralBouquet,
  GoldCornerArt,
  WaxSeal,
} from "./FloralArt";

// Tema Enchanted Floral Royale. Semua teks berasal dari data undangan (tidak ada nama/tanggal/lokasi tetap).
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Heading({ eyebrow, title, light }) {
  return (
    <div className={`efr-head${light ? " light" : ""}`}>
      {eyebrow && <p className="efr-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      <FloralGarland className="efr-garland" />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="efr-opening-copy">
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
function WeddingCalendar({ date }) {
  const d = new Date(date);
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(d);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  const year = get("year");
  const month = get("month") - 1;
  const day = get("day");
  const first = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7; // Senin = 0
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const title = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(year, month, 1)));
  return (
    <div className="efr-cal-card" aria-label="Kalender tanggal acara">
      <div className="efr-cal-title">{title}</div>
      <div className="efr-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>
        ))}
      </div>
    </div>
  );
}

function Portrait({ photo, name, initial }) {
  return (
    <div className="efr-oval">
      <div className="efr-oval-in" style={photo ? { backgroundImage: `url(${photo.photo_url})` } : undefined}>
        {!photo && <span>{initial}</span>}
      </div>
    </div>
  );
}

export default function FloralRoyaleLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const coverPhoto = inv.cover_photo_url || photos?.[0]?.photo_url;
  const gInit = (inv.groom_name || "").trim().charAt(0);
  const bInit = (inv.bride_name || "").trim().charAt(0);
  const bank = inv.gift_bank_name || inv.bank_name;
  const account = inv.gift_account_number || inv.bank_account;
  const owner = inv.gift_account_name || inv.bank_account_name;
  const qr = inv.gift_qr_url || inv.qr_code_url;
  const giftAddress = inv.gift_address;
  const hasGift = !!(bank || account || owner || qr || giftAddress);
  const dress = inv.dress_code;
  const story = quoteLines.slice(0, 8);

  return (
    <div className="efr">
      <FloralDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="efr-cover">
        <GoldCornerArt className="gc tl" />
        <GoldCornerArt className="gc tr" />
        <GoldCornerArt className="gc bl" />
        <GoldCornerArt className="gc br" />
        <p className="efr-kicker">THE WEDDING OF</p>
        <div className="efr-arch-wrap">
          <div className="efr-par-top" data-par="-0.05"><FloralSpray className="efr-spray top" /></div>
          <div className="efr-arch">
            <div className="efr-arch-in" style={coverPhoto ? { backgroundImage: `url(${coverPhoto})` } : undefined}>
              {!coverPhoto && <span>{gInit} &amp; {bInit}</span>}
            </div>
          </div>
          <div className="efr-par-bot" data-par="0.05"><FloralSpray className="efr-spray bottom" flip /></div>
          <WaxSeal className="efr-seal" />
        </div>
        <h1 className="efr-names">
          <span>{inv.groom_name}</span>
          <i>&amp;</i>
          <span>{inv.bride_name}</span>
        </h1>
        <p className="efr-date">{dateLabel} WIB</p>
        {guestName && (
          <div className="efr-guest">
            <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
            <strong>{guestName}</strong>
          </div>
        )}
        <OpenButton target="efr-content" />
      </header>

      <main id="efr-content">
        {/* ============ OPENING ============ */}
        <section className="efr-sec efr-open">
          <div className="efr-frame">
            <GoldCornerArt className="gc tl" />
            <GoldCornerArt className="gc tr" />
            <GoldCornerArt className="gc bl" />
            <GoldCornerArt className="gc br" />
            <p className="efr-eyebrow">DENGAN PENUH SYUKUR</p>
            <h2 className="efr-script">Undangan Pernikahan</h2>
            <Opening blocks={openingBlocks} />
            {quoteLines[0] && (
              <blockquote className="efr-quote">
                <span aria-hidden="true">“</span>
                {quoteLines[0]}
              </blockquote>
            )}
          </div>
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="efr-sec efr-couple" id="mempelai">
          <div className="efr-par-corner l" data-par="0.07"><FloralCorner className="efr-corner" /></div>
          <div className="efr-par-corner r" data-par="0.07"><FloralCorner className="efr-corner" /></div>
          <Heading eyebrow="THE BRIDE & GROOM" title="Mempelai" />
          <article className="efr-person">
            <Portrait photo={photos?.[1]} initial={gInit} />
            <h3>{inv.groom_name}</h3>
            {inv.groom_parents && <p>Putra dari<br /><strong>{inv.groom_parents}</strong></p>}
          </article>
          <div className="efr-amp" aria-hidden="true">&amp;</div>
          <article className="efr-person">
            <Portrait photo={photos?.[2]} initial={bInit} />
            <h3>{inv.bride_name}</h3>
            {inv.bride_parents && <p>Putri dari<br /><strong>{inv.bride_parents}</strong></p>}
          </article>
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="efr-sec efr-count">
          <Heading eyebrow="SAVE THE DATE" title="Menuju Hari Bahagia" light />
          <Countdown target={inv.event_date} />
          <p className="efr-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="efr-sec efr-story">
            <Heading eyebrow="OUR LOVE STORY" title="Kisah Cinta Kami" />
            <ol className="efr-timeline">
              {story.map((line, i) => (
                <li key={i}>
                  <span className="efr-node" aria-hidden="true">{ROMAN[i]}</span>
                  <div className="efr-chapter">
                    <small>Chapter {ROMAN[i]}</small>
                    <p>{line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="efr-sec efr-gallery" id="galeri">
            <div className="efr-par-corner l small" data-par="0.06"><FloralCorner className="efr-corner" /></div>
            <div className="efr-par-corner r small" data-par="0.06"><FloralCorner className="efr-corner" /></div>
            <Heading eyebrow="MOMEN BERHARGA" title="Galeri Kami" />
            <FloralCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="efr-sec efr-cal">
          <Heading eyebrow="CATAT TANGGALNYA" title="Wedding Calendar" />
          <WeddingCalendar date={inv.event_date} />
          <p className="efr-note">Kami menantikan kehadiran dan doa restu Anda.</p>
        </section>

        {/* ============ ACARA ============ */}
        <section className="efr-sec efr-event" id="acara">
          <Heading eyebrow="THE CELEBRATION" title="Akad & Resepsi" light />
          <div className="efr-event-card">
            <div className="efr-event-top">
              <span>{evParts.hari}</span>
              <strong>{evParts.tgl}</strong>
              <em>{evParts.bulan}</em>
            </div>
            <div className="efr-event-rule" />
            <div className="efr-event-row"><small>PUKUL</small><b>{evParts.jam} WIB</b></div>
            <div className="efr-event-row"><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b></div>
            {inv.venue_address && <p className="efr-addr">{inv.venue_address}</p>}
          </div>
        </section>

        {/* ============ PETA ============ */}
        {(inv.maps_embed_url || inv.maps_url) && (
          <section className="efr-sec efr-map">
            <Heading eyebrow="ARAH MENUJU ACARA" title="Lokasi" />
            {inv.maps_embed_url && (
              <div className="efr-map-frame">
                <iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" />
              </div>
            )}
            {inv.maps_url && (
              <a className="efr-btn" href={inv.maps_url} target="_blank" rel="noreferrer">BUKA GOOGLE MAPS ↗</a>
            )}
          </section>
        )}

        {/* ============ DRESS CODE (jika ada) ============ */}
        {dress && (
          <section className="efr-sec efr-dress">
            <Heading eyebrow="WEDDING ETIQUETTE" title="Dress Code" />
            <p className="efr-dress-text">{dress}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="efr-sec efr-rsvp" id="rsvp">
          <Heading eyebrow="KONFIRMASI KEHADIRAN" title="RSVP" />
          <p className="efr-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="efr-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
          {wishes?.length > 0 && (
            <div className="efr-wishes wishes">
              <h3>Wedding Wishes</h3>
              {wishes.map((w) => (
                <article key={w.id}>
                  <strong>{w.guest_name}</strong>
                  <small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small>
                  <p>{w.message}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ============ HADIAH (jika ada) ============ */}
        {hasGift && (
          <section className="efr-sec efr-gift">
            <Heading eyebrow="TANDA KASIH" title="Wedding Gift" light />
            <p className="efr-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="efr-card">
                <small>REKENING</small>
                {bank && <strong>{bank}</strong>}
                {account && <b>{account}</b>}
                {owner && <span>a.n. {owner}</span>}
                {account && <CopyButton text={String(account)} label="Salin Nomor" />}
              </div>
            )}
            {qr && (
              <div className="efr-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="efr-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="efr-sec efr-close">
          <p className="efr-eyebrow">TERIMA KASIH</p>
          <h2 className="efr-script">Sampai Jumpa di Hari Bahagia</h2>
          <p className="efr-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
          <p className="efr-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
          <div className="efr-par-bouquet" data-par="-0.04"><FloralBouquet className="efr-bouquet" /></div>
        </section>
      </main>
    </div>
  );
}
