import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import ChateauCarousel from "./ChateauCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { FcDefs, FcScene, FcDivider, FcMono, FcGift, FcCrown, FcBloom, FcBfly, FcDove, FcChateauMini, FcFountain, FcLantern, FcSteps, FcSparkles, FcPetals, FcIcon } from "./ChateauArt";

// Tema French Chateau (French Royal Garden). Château, taman formal, gerbang besi tempa, burung merpati,
// air mancur, dan lentera hanyalah SVG dekoratif. Semua data berasal dari undangan (Supabase):
// nama, foto mempelai (groom_photo_url / bride_photo_url), cover_photo_url, galeri, tanggal, lokasi, rekening, cerita.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children }) {
  return (
    <div className="fc-head">
      {eyebrow && <p className="fc-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <FcDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="fc-opening-copy">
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
    <div className="fc-cal" aria-label="Kalender tanggal acara">
      <div className="fc-cal-month">{title}<small>{year}</small></div>
      <div className="fc-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Foto dalam bingkai arch kerajaan bersepuh emas, dimahkotai dan dihiasi mawar.
function Arch({ url, initial, name, cls = "" }) {
  return (
    <div className={`fc-arch ${cls}`}>
      <FcCrown className="fc-arch-crown" />
      <div className="fc-arch-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <FcBloom kind="rose" className="fc-arch-b a" />
      <FcBloom kind="wild" className="fc-arch-b b" />
      <FcBloom kind="peony" className="fc-arch-b c" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`fc-prof ${side}`}>
      <div className="fc-prof-photo" data-par="0.03"><Arch url={photoUrl} initial={initial} name={nick} cls="big" /></div>
      <small>{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="fc-nick">{nick}</p>}
      {parents && <p className="fc-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function FrenchChateauLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const gInit = (inv.groom_name || "").trim().charAt(0).toUpperCase();
  const bInit = (inv.bride_name || "").trim().charAt(0).toUpperCase();
  // Cover & penutup: foto asli kedua mempelai bersama nama masing-masing. Bila belum diunggah:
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
      <div className={`fc-pair one ${cls}`}>
        <figure><Arch url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /><figcaption>{inv.groom_name} &amp; {inv.bride_name}</figcaption></figure>
      </div>
    ) : (
      <div className={`fc-pair ${cls}`}>
        <figure><Arch url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /><figcaption>{inv.groom_name}</figcaption></figure>
        <figure><Arch url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /><figcaption>{inv.bride_name}</figcaption></figure>
      </div>
    );

  const EventCard = ({ title, note, side }) => (
    <div className={`fc-card ${side}`}>
      <FcCrown className="fc-card-crown" />
      <FcBloom kind="rose" className="fc-card-b tl" /><FcBloom kind="rosel" className="fc-card-b br" />
      <h3>{title}</h3>
      <p className="fc-card-note">{note}</p>
      <div className="fc-card-row"><FcIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
      <div className="fc-card-row"><FcIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
      <div className="fc-card-row"><FcIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
      {inv.maps_url && <a className="fc-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
    </div>
  );

  return (
    <div className="fc">
      <FcDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="fc-hero">
        <FcScene className="fc-hero-scene" />
        <FcBfly className="fc-bf b1" />
        <FcBfly className="fc-bf b2" />
        <FcDove className="fc-dv d1" />
        <FcDove className="fc-dv d2" />
        <FcSparkles n={14} />
        <FcPetals n={8} />
        <div className="fc-hero-body">
          <p className="fc-kicker">Wedding Invitation</p>
          <Pair cls="pc" />
          <h1 className="fc-names"><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
          <p className="fc-date">{dateLabel} WIB</p>
          {guestName && (
            <div className="fc-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <div className="fc-spacer" />
          <OpenButton target="fc-content" />
        </div>
      </header>

      <main id="fc-content">
        {/* ============ PEMBUKA ============ */}
        <section className="fc-sec fc-open">
          <FcBfly className="fc-bf s1" />
          <FcMono a={gInit} b={bInit} className="fc-open-mono" />
          <p className="fc-eyebrow">BIEN-AIMÉS</p>
          <h2 className="fc-title">Undangan Pernikahan</h2>
          <FcDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="fc-quote">{quoteLines[0]}</blockquote>}
          <div className="fc-open-art" aria-hidden="true"><FcLantern className="fc-open-lan l" /><FcFountain className="fc-open-fountain" /><FcLantern className="fc-open-lan r" /></div>
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="fc-sec fc-couple" id="mempelai">
          <FcBfly className="fc-bf s2" />
          <Head eyebrow="PORTRAIT ROYAL">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="fc-amp" aria-hidden="true"><FcBloom kind="rose" /><span>&amp;</span><FcBloom kind="rosel" /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="fc-sec fc-count">
          <FcScene className="fc-count-scene" />
          <FcSparkles n={16} />
          <div className="fc-count-in">
            <p className="fc-eyebrow">LE GRAND JOUR</p>
            <h2 className="fc-title">Menuju Hari Bahagia</h2>
            <Countdown target={inv.event_date} />
            <p className="fc-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="fc-sec fc-story">
            <Head eyebrow="FRENCH ROMANCE JOURNAL">Kisah Cinta Kami</Head>
            <ol className="fc-trail">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="fc-node" aria-hidden="true"><FcBloom kind={["rose", "wild", "peony", "rosel"][i % 4]} /></span>
                    <div className="fc-page">
                      <span className="fc-page-no" aria-hidden="true">{ROMAN[i]}</span>
                      {ph && <div className="fc-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
                      <small>Chapter {ROMAN[i]}</small>
                      <p>{line}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <FcChateauMini className="fc-trail-end" />
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="fc-sec fc-gallery" id="galeri">
            <FcSparkles n={10} />
            <Head eyebrow="GALERIE DES SOUVENIRS">Galeri Foto</Head>
            <ChateauCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="fc-sec fc-calsec">
          <p className="fc-eyebrow">SAVE THE DATE</p>
          <h2 className="fc-title">Wedding Calendar</h2>
          <FcDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA ============ */}
        <section className="fc-sec fc-event" id="acara">
          <FcSteps className="fc-event-steps" />
          <Head eyebrow="CÉRÉMONIE AU CHÂTEAU">Akad &amp; Resepsi</Head>
          <EventCard title="Akad Nikah" note="Janji Suci" side="a" />
          <EventCard title="Resepsi" note="Perayaan Cinta" side="b" />
        </section>

        {inv.maps_embed_url && (
          <section className="fc-sec fc-map">
            <Head eyebrow="LE CHEMIN DU CHÂTEAU">Peta Lokasi</Head>
            <div className="fc-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="fc-sec fc-dress">
            <p className="fc-eyebrow">ÉTIQUETTE</p>
            <h2 className="fc-title">Dress Code</h2>
            <FcDivider />
            <p className="fc-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="fc-sec fc-rsvp" id="rsvp">
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="fc-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="fc-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="fc-sec fc-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="fc-wish-list">
              {wishes.map((w, i) => (
                <article key={w.id} style={{ "--tilt": `${i % 2 ? 0.7 : -0.7}deg` }}>
                  <p>{w.message}</p>
                  <footer><strong>{w.guest_name}</strong><small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small></footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============ HADIAH ============ */}
        {hasGift && (
          <section className="fc-sec fc-gift">
            <FcGift />
            <Head eyebrow="BOUTIQUE DES CADEAUX">Wedding Gift</Head>
            <p className="fc-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="fc-bankcard">
                <FcCrown className="fc-bank-crown" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="fc-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="fc-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="fc-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="fc-sec fc-finale">
          <FcScene className="fc-finale-scene" />
          <FcSparkles n={16} />
          <FcPetals n={10} />
          <FcBfly className="fc-bf s3" />
          <FcDove className="fc-dv d3" />
          <div className="fc-finale-in">
            <p className="fc-eyebrow">FIN DE LA FÊTE</p>
            <h2 className="fc-title">Terima Kasih</h2>
            <p className="fc-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <p className="fc-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
            <p className="fc-forever">Pour Toujours, Mon Amour</p>
          </div>
        </section>
      </main>
    </div>
  );
}
