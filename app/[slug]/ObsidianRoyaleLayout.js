import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import ObsidianCarousel from "./ObsidianCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { ObDefs, ObCorner, ObFrame, ObChandelier, ObCrest, ObDivider, ObRose, ObRibbon, ObDust, ObPetals, ObIcon } from "./ObsidianArt";

// Tema Obsidian Royale (Luxury Black, Royal, Elegant, Grand).
// Semua data dari undangan: nama, foto mempelai (groom_photo_url / bride_photo_url), cover_photo_url,
// galeri, tanggal, lokasi, rekening, cerita. Ornamen hanyalah SVG dekoratif.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children }) {
  return (
    <div className="ob-head">
      {eyebrow && <p className="ob-eyebrow">{eyebrow}</p>}
      <h2 className="ob-gold-text">{children}</h2>
      <ObDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="ob-opening-copy">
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
    <div className="ob-cal" aria-label="Kalender tanggal acara">
      <div className="ob-cal-month">{title}<small>{year}</small></div>
      <div className="ob-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Foto dalam bingkai arch emas. Dua foto (pria | wanita) dapat berbagi satu bingkai.
function Arch({ photos, initials, label, cls = "" }) {
  return (
    <div className={`ob-arch ${cls}`} role="img" aria-label={label}>
      {photos.map((u, i) => (
        <span key={i} className="ob-half" style={u ? { backgroundImage: `url(${u})` } : undefined}>{!u && <b>{initials[i]}</b>}</span>
      ))}
      <ObRose className="ob-arch-r a" color="#541c2b" />
      <ObRose className="ob-arch-r b" color="#161616" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`ob-prof ${side}`}>
      <div data-par="0.03"><Arch photos={[photoUrl]} initials={[initial]} label={`Foto ${nick}`} cls="solo" /></div>
      <small>{role}</small>
      <h3 className="ob-gold-text">{full || nick}</h3>
      {full && full !== nick && <p className="ob-nick">{nick}</p>}
      {parents && <p className="ob-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function ObsidianRoyaleLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const gInit = (inv.groom_name || "").trim().charAt(0).toUpperCase();
  const bInit = (inv.bride_name || "").trim().charAt(0).toUpperCase();
  // Cover & penutup: foto asli kedua mempelai dalam satu bingkai. Bila belum diunggah: foto cover, lalu foto galeri pertama.
  const hasProfiles = !!(inv.groom_photo_url || inv.bride_photo_url);
  const single = !hasProfiles ? (inv.cover_photo_url || photos?.[0]?.photo_url || null) : null;
  const couplePhotos = hasProfiles ? [inv.groom_photo_url, inv.bride_photo_url] : [single];
  const coupleInit = hasProfiles ? [gInit, bInit] : [`${gInit}&${bInit}`];
  const coupleLabel = `Foto ${inv.groom_name} dan ${inv.bride_name}`;
  const bank = inv.gift_bank_name || inv.bank_name;
  const account = inv.gift_account_number || inv.bank_account;
  const owner = inv.gift_account_name || inv.bank_account_name;
  const qr = inv.gift_qr_url || inv.qr_code_url;
  const giftAddress = inv.gift_address;
  const hasGift = !!(bank || account || owner || qr || giftAddress);
  const story = quoteLines.slice(0, 8);

  const EventCard = ({ title, note }) => (
    <div className="ob-card">
      <ObCorner className="tl" /><ObCorner className="br" rose="#161616" />
      <h3 className="ob-gold-text">{title}</h3>
      <p className="ob-card-note">{note}</p>
      <div className="ob-card-row"><ObIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
      <div className="ob-card-row"><ObIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
      <div className="ob-card-row"><ObIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
      {inv.maps_url && <a className="ob-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Lihat Lokasi</a>}
    </div>
  );

  return (
    <div className="ob">
      <ObDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="ob-hero">
        <ObFrame />
        <div className="ob-hero-chand" data-par="0.04"><ObChandelier /></div>
        <ObDust n={16} />
        <ObPetals n={5} />
        <div className="ob-hero-body">
          <p className="ob-kicker">The Wedding of</p>
          <Arch photos={couplePhotos} initials={coupleInit} label={coupleLabel} cls="cover" />
          <h1 className="ob-names"><span className="ob-gold-text">{inv.groom_name}</span><i>&amp;</i><span className="ob-gold-text">{inv.bride_name}</span></h1>
          <p className="ob-date">{dateLabel} WIB</p>
          {guestName && (
            <div className="ob-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <OpenButton target="ob-content" />
        </div>
      </header>

      <main id="ob-content">
        {/* ============ PEMBUKA ============ */}
        <section className="ob-sec ob-open">
          <div className="ob-orn tl" data-par="0.05"><ObCorner /></div>
          <div className="ob-orn br" data-par="-0.05"><ObCorner rose="#161616" /></div>
          <ObCrest a={gInit} b={bInit} className="ob-sec-crest" />
          <p className="ob-eyebrow">UNDANGAN PERNIKAHAN</p>
          <h2 className="ob-gold-text ob-title">Save the Date</h2>
          <ObDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="ob-quote">{quoteLines[0]}</blockquote>}
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="ob-sec ob-couple" id="mempelai">
          <div className="ob-orn tr" data-par="0.05"><ObCorner rose="#541c2b" /></div>
          <Head eyebrow="THE BRIDE &amp; GROOM">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="ob-amp" aria-hidden="true"><ObDivider /><span>&amp;</span><ObDivider /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="ob-sec ob-count">
          <ObChandelier className="ob-count-chand" />
          <ObDust n={10} />
          <p className="ob-eyebrow">COUNTING THE MOMENTS</p>
          <h2 className="ob-gold-text ob-title">Menuju Hari Bahagia</h2>
          <Countdown target={inv.event_date} />
          <p className="ob-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="ob-sec ob-story">
            <Head eyebrow="THE ROYAL JOURNAL">Kisah Cinta Kami</Head>
            <ol className="ob-line">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="ob-node" aria-hidden="true">{ROMAN[i]}</span>
                    <div className="ob-panel">
                      {ph && <div className="ob-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
                      <small>Chapter {ROMAN[i]}</small>
                      <p>{line}</p>
                      <span className="ob-heart" aria-hidden="true">&#10086;</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="ob-sec ob-gallery" id="galeri">
            <div className="ob-orn tl" data-par="0.05"><ObCorner /></div>
            <Head eyebrow="LUXURY EDITORIAL">Galeri Foto</Head>
            <ObsidianCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="ob-sec ob-calsec">
          <p className="ob-eyebrow">SAVE THE DATE</p>
          <h2 className="ob-gold-text ob-title">Wedding Calendar</h2>
          <ObDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA: AKAD & RESEPSI ============ */}
        <section className="ob-sec ob-event" id="acara">
          <div className="ob-orn br" data-par="-0.05"><ObCorner rose="#541c2b" /></div>
          <Head eyebrow="THE CELEBRATION">Akad &amp; Resepsi</Head>
          <EventCard title="Akad Nikah" note="Sakral &amp; Khidmat" />
          <EventCard title="Resepsi" note="Perayaan Bersama" />
        </section>

        {inv.maps_embed_url && (
          <section className="ob-sec ob-map">
            <Head eyebrow="LOCATION">Peta Lokasi</Head>
            <div className="ob-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="ob-sec ob-dress">
            <p className="ob-eyebrow">WEDDING ETIQUETTE</p>
            <h2 className="ob-gold-text ob-title">Dress Code</h2>
            <ObDivider />
            <p className="ob-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="ob-sec ob-rsvp" id="rsvp">
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="ob-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="ob-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="ob-sec ob-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="ob-wishes">
              {wishes.map((w) => (
                <article key={w.id}>
                  <p>{w.message}</p>
                  <footer><strong>{w.guest_name}</strong><small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small></footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============ HADIAH ============ */}
        {hasGift && (
          <section className="ob-sec ob-gift">
            <ObRibbon />
            <Head eyebrow="TANDA KASIH">Wedding Gift</Head>
            <p className="ob-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="ob-bankcard">
                <ObCorner className="tl" /><ObCorner className="br" rose="#161616" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="ob-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="ob-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="ob-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="ob-sec ob-end">
          <ObFrame />
          <ObPetals n={7} />
          <ObDust n={14} />
          <ObRose className="ob-end-r a" color="#541c2b" /><ObRose className="ob-end-r b" color="#6b2236" /><ObRose className="ob-end-r c" color="#161616" />
          <div className="ob-end-in">
            <ObCrest a={gInit} b={bInit} className="ob-sec-crest" />
            <p className="ob-eyebrow">WITH ALL OUR LOVE</p>
            <h2 className="ob-gold-text ob-title">Terima Kasih</h2>
            <p className="ob-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Arch photos={couplePhotos} initials={coupleInit} label={coupleLabel} cls="end" />
            <p className="ob-sign"><span className="ob-gold-text">{inv.groom_name}</span> <i>&amp;</i> <span className="ob-gold-text">{inv.bride_name}</span></p>
          </div>
        </section>
      </main>
    </div>
  );
}
