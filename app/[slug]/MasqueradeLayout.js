import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import MasqueradeCarousel from "./MasqueradeCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { MqDefs, MqMask, MqStrand, MqBottom, MqCorner, MqFrame, MqBloom, MqSprig, MqDivider, MqMini, MqGift, MqIcon, MqGlitter, MqPetals } from "./MasqueradeArt";

// Tema Masquerade Noir (Glam Masquerade Wedding). Topeng hitam berkilau dengan mahkota emas, dahlia hitam, mawar blush,
// daun emas, dan untaian manik hanyalah SVG dekoratif. Semua data berasal dari undangan (Supabase):
// nama, foto mempelai (groom_photo_url / bride_photo_url), cover_photo_url, galeri, tanggal, lokasi, rekening, cerita.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children }) {
  return (
    <div className="mq-head">
      {eyebrow && <p className="mq-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <MqDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="mq-opening-copy">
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
    <div className="mq-cal" aria-label="Kalender tanggal acara">
      <div className="mq-cal-month">{title}<small>{year}</small></div>
      <div className="mq-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Foto dalam bingkai lengkung bergaris emas tipis dengan ranting daun di kedua sudut bawah.
function Photo({ url, initial, name, cls = "" }) {
  return (
    <div className={`mq-ph ${cls}`}>
      <div className="mq-ph-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <MqSprig className="mq-ph-s l" /><MqSprig className="mq-ph-s r" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`mq-prof ${side}`}>
      <div className="mq-prof-photo" data-par="0.03"><Photo url={photoUrl} initial={initial} name={nick} cls="big" /></div>
      <small>{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="mq-nick">{nick}</p>}
      {parents && <p className="mq-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function MasqueradeLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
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
      <div className={`mq-pair one ${cls}`}>
        <figure><Photo url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /></figure>
      </div>
    ) : (
      <div className={`mq-pair ${cls}`}>
        <figure><Photo url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /></figure>
        <figure><Photo url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /></figure>
      </div>
    );

  const Names = ({ className = "" }) => (
    <h1 className={`mq-names ${className}`}><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
  );

  const EventCard = ({ title, note, side }) => (
    <div className={`mq-card ${side}`}>
      <MqFrame />
      <MqBloom kind="rose" className="mq-card-fl" />
      <h3>{title}</h3>
      <p className="mq-card-note">{note}</p>
      <div className="mq-card-row"><MqIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
      <div className="mq-card-row"><MqIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
      <div className="mq-card-row"><MqIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
      {inv.maps_url && <a className="mq-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
    </div>
  );

  return (
    <div className="mq">
      <MqDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="mq-hero">
        <MqFrame />
        <MqStrand className="mq-strand l" /><MqStrand className="mq-strand r" />
        <MqMask className="mq-hero-mask" />
        <MqBottom className="mq-hero-bot" />
        <MqGlitter n={14} />
        <MqPetals n={6} />
        <div className="mq-hero-body">
          <p className="mq-kicker">Together with<br />their families</p>
          <Pair cls="pc" />
          <Names />
          <p className="mq-req">Request your presence<br />at their wedding</p>
          <p className="mq-date">{dateLabel} WIB</p>
          {guestName && (
            <div className="mq-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <div className="mq-spacer" />
          <OpenButton target="mq-content" />
        </div>
      </header>

      <main id="mq-content">
        {/* ============ PEMBUKA ============ */}
        <section className="mq-sec mq-open">
          <MqCorner className="mq-co tl" /><MqCorner className="mq-co br" />
          <MqMini className="mq-open-mask" />
          <p className="mq-eyebrow">TOGETHER WITH THEIR FAMILIES</p>
          <h2 className="mq-title">Undangan Pernikahan</h2>
          <MqDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="mq-quote">{quoteLines[0]}</blockquote>}
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="mq-sec mq-couple" id="mempelai">
          <MqFrame />
          <Head eyebrow="THE COUPLE">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="mq-amp" aria-hidden="true"><MqBloom kind="rose" /><span>&amp;</span><MqBloom kind="rose" /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="mq-sec mq-count">
          <MqFrame />
          <MqBottom className="mq-count-bot" />
          <MqGlitter n={12} />
          <div className="mq-count-in">
            <p className="mq-eyebrow">MENUJU HARI BAHAGIA</p>
            <h2 className="mq-title">Hitung Mundur</h2>
            <Countdown target={inv.event_date} />
            <p className="mq-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="mq-sec mq-story">
            <Head eyebrow="OUR LOVE STORY">Kisah Cinta Kami</Head>
            <ol className="mq-line">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="mq-node" aria-hidden="true"><MqBloom kind="rose" /></span>
                    <div className="mq-panel">
                      {ph && <div className="mq-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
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
          <section className="mq-sec mq-gallery" id="galeri">
            <MqGlitter n={8} />
            <Head eyebrow="MOMENTS OF HAPPINESS">Galeri Foto</Head>
            <MasqueradeCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="mq-sec mq-calsec">
          <p className="mq-eyebrow">SAVE THE DATE</p>
          <h2 className="mq-title">Wedding Calendar</h2>
          <MqDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA ============ */}
        <section className="mq-sec mq-event" id="acara">
          <MqCorner className="mq-co tl" /><MqCorner className="mq-co tr" />
          <Head eyebrow="THE WEDDING CEREMONY">Akad &amp; Resepsi</Head>
          <p className="mq-script">Reception to Follow</p>
          <EventCard title="Akad Nikah" note="Janji Suci" side="a" />
          <EventCard title="Resepsi" note="Perayaan Bahagia" side="b" />
        </section>

        {inv.maps_embed_url && (
          <section className="mq-sec mq-map">
            <Head eyebrow="LOCATION">Peta Lokasi</Head>
            <div className="mq-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="mq-sec mq-dress">
            <p className="mq-eyebrow">DRESS CODE</p>
            <h2 className="mq-title">Tema Busana</h2>
            <MqDivider />
            <p className="mq-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="mq-sec mq-rsvp" id="rsvp">
          <MqFrame />
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="mq-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="mq-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="mq-sec mq-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="mq-wish-list">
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
          <section className="mq-sec mq-gift">
            <MqGift />
            <Head eyebrow="WEDDING GIFT">Tanda Kasih</Head>
            <p className="mq-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="mq-bankcard">
                <MqBloom kind="rose" className="mq-bank-b" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="mq-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="mq-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="mq-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="mq-sec mq-finale">
          <MqFrame />
          <MqStrand className="mq-strand l" /><MqStrand className="mq-strand r" />
          <MqGlitter n={14} />
          <MqPetals n={8} />
          <MqBottom className="mq-fin-bot" />
          <div className="mq-finale-in">
            <MqMini className="mq-fin-mask" />
            <p className="mq-eyebrow">WITH GRATITUDE</p>
            <h2 className="mq-title">Terima Kasih</h2>
            <p className="mq-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <Names className="fin" />
            <p className="mq-forever">Forever &amp; Always</p>
          </div>
        </section>
      </main>
    </div>
  );
}
