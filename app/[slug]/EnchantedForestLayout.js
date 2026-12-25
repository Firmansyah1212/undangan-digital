import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import ForestCarousel from "./ForestCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { EfDefs, EfForest, EfWreath, EfBranch, EfSprig, EfFrame, EfBloom, EfDivider, EfGift, EfIcon, EfFlies, EfLeaves } from "./EnchantedForestArt";

// Tema Enchanted Forest (Mystic Evergreen Wedding). Hutan pinus berkabut, jalan bercahaya, karangan daun,
// beri tembaga, dan mawar krem hanyalah SVG dekoratif. Semua data berasal dari undangan (Supabase):
// nama, foto mempelai (groom_photo_url / bride_photo_url), cover_photo_url, galeri, tanggal, lokasi, rekening, cerita.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children }) {
  return (
    <div className="ef-head">
      {eyebrow && <p className="ef-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <EfDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="ef-opening-copy">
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
    <div className="ef-cal" aria-label="Kalender tanggal acara">
      <div className="ef-cal-month">{title}<small>{year}</small></div>
      <div className="ef-cal-grid">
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
    <div className={`ef-ph ${cls}`}>
      <div className="ef-ph-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <EfSprig className="ef-ph-s l" /><EfSprig className="ef-ph-s r" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`ef-prof ${side}`}>
      <div className="ef-prof-photo" data-par="0.03"><Photo url={photoUrl} initial={initial} name={nick} cls="big" /></div>
      <small>{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="ef-nick">{nick}</p>}
      {parents && <p className="ef-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function EnchantedForestLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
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
      <div className={`ef-pair one ${cls}`}>
        <figure><Photo url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /></figure>
      </div>
    ) : (
      <div className={`ef-pair ${cls}`}>
        <figure><Photo url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /></figure>
        <figure><Photo url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /></figure>
      </div>
    );

  const Names = ({ className = "" }) => (
    <h1 className={`ef-names ${className}`}><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
  );

  const EventCard = ({ title, note, side }) => (
    <div className={`ef-card ${side}`}>
      <EfFrame />
      <EfBloom kind="flw" className="ef-card-fl" />
      <h3>{title}</h3>
      <p className="ef-card-note">{note}</p>
      <div className="ef-card-row"><EfIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
      <div className="ef-card-row"><EfIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
      <div className="ef-card-row"><EfIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
      {inv.maps_url && <a className="ef-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
    </div>
  );

  return (
    <div className="ef">
      <EfDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="ef-hero">
        <EfFrame />
        <EfForest className="ef-hero-forest" />
        <EfFlies n={14} />
        <EfLeaves n={6} />
        <EfWreath className="ef-hero-wreath" />
        <div className="ef-hero-body">
          <p className="ef-kicker">Together with their families</p>
          <Names />
          <Pair cls="pc" />
          <p className="ef-req">Request your presence<br />at their wedding</p>
          <p className="ef-date">{dateLabel} WIB</p>
          {guestName && (
            <div className="ef-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <div className="ef-spacer" />
          <OpenButton target="ef-content" />
        </div>
      </header>

      <main id="ef-content">
        {/* ============ PEMBUKA ============ */}
        <section className="ef-sec ef-open">
          <EfBranch className="ef-os l" /><EfBranch className="ef-os r" />
          <EfBloom kind="rose" className="ef-open-rose" />
          <p className="ef-eyebrow">TOGETHER WITH THEIR FAMILIES</p>
          <h2 className="ef-title">Undangan Pernikahan</h2>
          <EfDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="ef-quote">{quoteLines[0]}</blockquote>}
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="ef-sec ef-couple" id="mempelai">
          <EfFrame />
          <Head eyebrow="THE COUPLE">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="ef-amp" aria-hidden="true"><EfBloom kind="flw" /><span>&amp;</span><EfBloom kind="flw" /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="ef-sec ef-count">
          <EfFrame />
          <EfForest className="ef-count-forest" />
          <EfFlies n={12} />
          <div className="ef-count-in">
            <p className="ef-eyebrow">MENUJU HARI BAHAGIA</p>
            <h2 className="ef-title">Hitung Mundur</h2>
            <Countdown target={inv.event_date} />
            <p className="ef-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="ef-sec ef-story">
            <Head eyebrow="OUR LOVE STORY">Kisah Cinta Kami</Head>
            <ol className="ef-line">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="ef-node" aria-hidden="true"><EfBloom kind="flw" /></span>
                    <div className="ef-panel">
                      {ph && <div className="ef-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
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
          <section className="ef-sec ef-gallery" id="galeri">
            <EfFlies n={8} />
            <Head eyebrow="MOMENTS OF HAPPINESS">Galeri Foto</Head>
            <ForestCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="ef-sec ef-calsec">
          <p className="ef-eyebrow">SAVE THE DATE</p>
          <h2 className="ef-title">Wedding Calendar</h2>
          <EfDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA ============ */}
        <section className="ef-sec ef-event" id="acara">
          <EfBranch className="ef-es l" /><EfBranch className="ef-es r" />
          <Head eyebrow="THE WEDDING CEREMONY">Akad &amp; Resepsi</Head>
          <p className="ef-script">Reception to Follow</p>
          <EventCard title="Akad Nikah" note="Janji Suci" side="a" />
          <EventCard title="Resepsi" note="Perayaan Bahagia" side="b" />
        </section>

        {inv.maps_embed_url && (
          <section className="ef-sec ef-map">
            <Head eyebrow="LOCATION">Peta Lokasi</Head>
            <div className="ef-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="ef-sec ef-dress">
            <p className="ef-eyebrow">DRESS CODE</p>
            <h2 className="ef-title">Tema Busana</h2>
            <EfDivider />
            <p className="ef-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="ef-sec ef-rsvp" id="rsvp">
          <EfFrame />
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="ef-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="ef-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="ef-sec ef-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="ef-wish-list">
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
          <section className="ef-sec ef-gift">
            <EfGift />
            <Head eyebrow="WEDDING GIFT">Tanda Kasih</Head>
            <p className="ef-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="ef-bankcard">
                <EfBloom kind="flw" className="ef-bank-b" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="ef-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="ef-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="ef-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="ef-sec ef-finale">
          <EfFrame />
          <EfForest className="ef-fin-forest" />
          <EfFlies n={14} />
          <EfLeaves n={8} />
          <EfWreath className="ef-fin-wreath" />
          <div className="ef-finale-in">
            <p className="ef-eyebrow">WITH GRATITUDE</p>
            <h2 className="ef-title">Terima Kasih</h2>
            <p className="ef-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <Names className="fin" />
            <p className="ef-forever">Forever &amp; Always</p>
          </div>
        </section>
      </main>
    </div>
  );
}
