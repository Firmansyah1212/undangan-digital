import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import DoubleHappinessCarousel from "./DoubleHappinessCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { DhDefs, DhTop, DhSide, DhFrame, DhWaves, DhXi, DhSpark, DhBloom, DhDivider, DhGift, DhIcon, DhSparkles, DhPetals } from "./DoubleHappinessArt";

// Tema Double Happiness Red (Chinese Royal Red & Gold). Peony dan krisan kertas bersepuh emas, bingkai huiwen,
// awan seigaiha, dan simbol 囍 hanyalah SVG dekoratif. Semua data berasal dari undangan (Supabase):
// nama, foto mempelai (groom_photo_url / bride_photo_url), cover_photo_url, galeri, tanggal, lokasi, rekening, cerita.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children }) {
  return (
    <div className="dh-head">
      {eyebrow && <p className="dh-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <DhDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="dh-opening-copy">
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
    <div className="dh-cal" aria-label="Kalender tanggal acara">
      <div className="dh-cal-month">{title}<small>{year}</small></div>
      <div className="dh-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Foto dalam bingkai persegi emas dengan sudut huiwen dan bunga plum.
function Photo({ url, initial, name, cls = "" }) {
  return (
    <div className={`dh-ph ${cls}`}>
      <div className="dh-ph-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <DhFrame />
      <DhBloom kind="plum" className="dh-ph-b a" />
      <DhBloom kind="plumg" className="dh-ph-b b" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`dh-prof ${side}`}>
      <div className="dh-prof-photo" data-par="0.03"><Photo url={photoUrl} initial={initial} name={nick} cls="big" /></div>
      <small>{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="dh-nick">{nick}</p>}
      {parents && <p className="dh-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function DoubleHappinessLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const gInit = (inv.groom_name || "").trim().charAt(0).toUpperCase();
  const bInit = (inv.bride_name || "").trim().charAt(0).toUpperCase();
  // Cover & penutup: foto asli kedua mempelai di atas nama masing-masing. Bila belum diunggah:
  // foto cover, lalu foto galeri pertama, lalu inisial.
  const hasProfiles = !!(inv.groom_photo_url || inv.bride_photo_url);
  const single = !hasProfiles ? (inv.cover_photo_url || photos?.[0]?.photo_url || null) : null;
  const bank = inv.gift_bank_name || inv.bank_name;
  const account = inv.gift_account_number || inv.bank_account;
  const owner = inv.gift_account_name || inv.bank_account_name;
  const qr = inv.gift_qr_url || inv.qr_code_url;
  const giftAddress = inv.gift_address;
  const hasGift = !!(bank || account || owner || qr || giftAddress);
  const story = quoteLines.slice(0, 8);

  const Pair = ({ cls }) =>
    single ? (
      <div className={`dh-pair one ${cls}`}>
        <figure><Photo url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /></figure>
      </div>
    ) : (
      <div className={`dh-pair ${cls}`}>
        <figure><Photo url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /></figure>
        <figure><Photo url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /></figure>
      </div>
    );

  const Names = ({ className = "" }) => (
    <h1 className={`dh-names ${className}`}><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
  );

  const EventCard = ({ title, note, side }) => (
    <div className={`dh-card ${side}`}>
      <DhFrame />
      <DhXi className="dh-card-xi" />
      <h3>{title}</h3>
      <p className="dh-card-note">{note}</p>
      <div className="dh-card-row"><DhIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
      <div className="dh-card-row"><DhIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
      <div className="dh-card-row"><DhIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
      {inv.maps_url && <a className="dh-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
    </div>
  );

  return (
    <div className="dh">
      <DhDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="dh-hero">
        <DhFrame className="hero" />
        <DhTop className="dh-hero-top" />
        <DhSide className="dh-hero-side l" /><DhSide className="dh-hero-side r" />
        <DhWaves className="dh-hw a" /><DhWaves className="dh-hw b" /><DhWaves className="dh-hw c" /><DhWaves className="dh-hw d" />
        <DhTop className="dh-hero-bot" />
        <DhSparkles n={12} />
        <DhPetals n={7} />
        <div className="dh-hero-body">
          <DhXi className="dh-hero-xi" />
          <p className="dh-kicker"><small>THE</small><b>WEDDING</b><span>INVITATIONS</span></p>
          <Pair cls="pc" />
          <Names />
          <p className="dh-date">{dateLabel} WIB</p>
          {guestName && (
            <div className="dh-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <div className="dh-spacer" />
          <OpenButton target="dh-content" />
        </div>
      </header>

      <main id="dh-content">
        {/* ============ PEMBUKA ============ */}
        <section className="dh-sec dh-open">
          <DhSide className="dh-os l" /><DhSide className="dh-os r" />
          <DhXi className="dh-open-xi" />
          <p className="dh-eyebrow">THE WEDDING OF</p>
          <h2 className="dh-title">Undangan Pernikahan</h2>
          <DhDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="dh-quote">{quoteLines[0]}</blockquote>}
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="dh-sec dh-couple" id="mempelai">
          <DhFrame />
          <Head eyebrow="THE HAPPY COUPLE">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="dh-amp" aria-hidden="true"><DhBloom kind="plum" /><span>&amp;</span><DhBloom kind="plum" /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="dh-sec dh-count">
          <DhFrame />
          <DhWaves className="dh-cw a" /><DhWaves className="dh-cw b" />
          <DhSparkles n={12} />
          <div className="dh-count-in">
            <DhXi className="dh-count-xi" />
            <p className="dh-eyebrow">MENUJU HARI BAHAGIA</p>
            <h2 className="dh-title">Hitung Mundur</h2>
            <Countdown target={inv.event_date} />
            <p className="dh-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="dh-sec dh-story">
            <Head eyebrow="OUR LOVE STORY">Kisah Cinta Kami</Head>
            <ol className="dh-line">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="dh-node" aria-hidden="true"><DhBloom kind="plum" /></span>
                    <div className="dh-panel">
                      {ph && <div className="dh-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
                      <small>Chapter {ROMAN[i]}</small>
                      <p>{line}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="dh-sec dh-gallery" id="galeri">
            <DhSparkles n={8} />
            <Head eyebrow="MOMENTS OF HAPPINESS">Galeri Foto</Head>
            <DoubleHappinessCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="dh-sec dh-calsec">
          <p className="dh-eyebrow">SAVE THE DATE</p>
          <h2 className="dh-title">Wedding Calendar</h2>
          <DhDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA ============ */}
        <section className="dh-sec dh-event" id="acara">
          <DhTop className="dh-event-top" />
          <Head eyebrow="THE WEDDING CEREMONY">Akad &amp; Resepsi</Head>
          <EventCard title="Akad Nikah" note="Janji Suci" side="a" />
          <EventCard title="Resepsi" note="Perayaan Bahagia" side="b" />
        </section>

        {inv.maps_embed_url && (
          <section className="dh-sec dh-map">
            <Head eyebrow="LOCATION">Peta Lokasi</Head>
            <div className="dh-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="dh-sec dh-dress">
            <p className="dh-eyebrow">DRESS CODE</p>
            <h2 className="dh-title">Tema Busana</h2>
            <DhDivider />
            <p className="dh-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="dh-sec dh-rsvp" id="rsvp">
          <DhFrame />
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="dh-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="dh-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="dh-sec dh-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="dh-wish-list">
              {wishes.map((w, i) => (
                <article key={w.id} style={{ "--tilt": `${i % 2 ? 0.5 : -0.5}deg` }}>
                  <p>{w.message}</p>
                  <footer><strong>{w.guest_name}</strong><small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small></footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============ HADIAH ============ */}
        {hasGift && (
          <section className="dh-sec dh-gift">
            <DhGift />
            <Head eyebrow="WEDDING GIFT">Tanda Kasih</Head>
            <p className="dh-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="dh-bankcard">
                <DhBloom kind="plumg" className="dh-bank-b" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="dh-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="dh-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="dh-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="dh-sec dh-finale">
          <DhFrame />
          <DhTop className="dh-fin-top" />
          <DhSide className="dh-fin-side l" /><DhSide className="dh-fin-side r" />
          <DhTop className="dh-fin-bot" />
          <DhSparkles n={14} />
          <DhPetals n={9} />
          <div className="dh-finale-in">
            <DhXi className="dh-fin-xi" />
            <p className="dh-eyebrow">DOUBLE HAPPINESS</p>
            <h2 className="dh-title">Terima Kasih</h2>
            <p className="dh-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <Names className="fin" />
            <p className="dh-forever">Together, Forever</p>
          </div>
        </section>
      </main>
    </div>
  );
}
