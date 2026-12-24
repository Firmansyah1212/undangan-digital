import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import FairytaleCarousel from "./FairytaleCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { FtDefs, FtScene, FtDivider, FtMono, FtGift, FtCrown, FtBloom, FtBfly, FtCastleMini, FtFountain, FtLantern, FtSteps, FtSparkles, FtPetals, FtIcon } from "./FairytaleArt";

// Tema Enchanted Fairytale (Luxury Fairytale Wedding). Kastil, kereta kencana, gerbang, taman bunga,
// air mancur, dan lentera hanyalah SVG dekoratif. Semua data berasal dari undangan (Supabase):
// nama, foto mempelai (groom_photo_url / bride_photo_url), cover_photo_url, galeri, tanggal, lokasi, rekening, cerita.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children }) {
  return (
    <div className="ft-head">
      {eyebrow && <p className="ft-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <FtDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="ft-opening-copy">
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
    <div className="ft-cal" aria-label="Kalender tanggal acara">
      <div className="ft-cal-month">{title}<small>{year}</small></div>
      <div className="ft-cal-grid">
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
    <div className={`ft-arch ${cls}`}>
      <FtCrown className="ft-arch-crown" />
      <div className="ft-arch-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <FtBloom kind="rose" className="ft-arch-b a" />
      <FtBloom kind="wild" className="ft-arch-b b" />
      <FtBloom kind="peony" className="ft-arch-b c" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`ft-prof ${side}`}>
      <div className="ft-prof-photo" data-par="0.03"><Arch url={photoUrl} initial={initial} name={nick} cls="big" /></div>
      <small>{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="ft-nick">{nick}</p>}
      {parents && <p className="ft-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function EnchantedFairytaleLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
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
      <div className={`ft-pair one ${cls}`}>
        <figure><Arch url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /><figcaption>{inv.groom_name} &amp; {inv.bride_name}</figcaption></figure>
      </div>
    ) : (
      <div className={`ft-pair ${cls}`}>
        <figure><Arch url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /><figcaption>{inv.groom_name}</figcaption></figure>
        <figure><Arch url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /><figcaption>{inv.bride_name}</figcaption></figure>
      </div>
    );

  const EventCard = ({ title, note, side }) => (
    <div className={`ft-card ${side}`}>
      <FtCrown className="ft-card-crown" />
      <FtBloom kind="rose" className="ft-card-b tl" /><FtBloom kind="rosel" className="ft-card-b br" />
      <h3>{title}</h3>
      <p className="ft-card-note">{note}</p>
      <div className="ft-card-row"><FtIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
      <div className="ft-card-row"><FtIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
      <div className="ft-card-row"><FtIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
      {inv.maps_url && <a className="ft-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
    </div>
  );

  return (
    <div className="ft">
      <FtDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="ft-hero">
        <FtScene className="ft-hero-scene" />
        <FtBfly className="ft-bf b1" />
        <FtBfly className="ft-bf b2" />
        <FtSparkles n={14} />
        <FtPetals n={8} />
        <div className="ft-hero-body">
          <p className="ft-kicker">Wedding Invitation</p>
          <Pair cls="pc" />
          <h1 className="ft-names"><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
          <p className="ft-date">{dateLabel} WIB</p>
          {guestName && (
            <div className="ft-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <div className="ft-spacer" />
          <OpenButton target="ft-content" />
        </div>
      </header>

      <main id="ft-content">
        {/* ============ PEMBUKA ============ */}
        <section className="ft-sec ft-open">
          <FtBfly className="ft-bf s1" />
          <FtMono a={gInit} b={bInit} className="ft-open-mono" />
          <p className="ft-eyebrow">ONCE UPON A TIME</p>
          <h2 className="ft-title">Undangan Pernikahan</h2>
          <FtDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="ft-quote">{quoteLines[0]}</blockquote>}
          <div className="ft-open-art" aria-hidden="true"><FtLantern className="ft-open-lan l" /><FtFountain className="ft-open-fountain" /><FtLantern className="ft-open-lan r" /></div>
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="ft-sec ft-couple" id="mempelai">
          <FtBfly className="ft-bf s2" />
          <Head eyebrow="ROYAL PORTRAIT">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="ft-amp" aria-hidden="true"><FtBloom kind="rose" /><span>&amp;</span><FtBloom kind="rosel" /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="ft-sec ft-count">
          <FtScene className="ft-count-scene" />
          <FtSparkles n={16} />
          <div className="ft-count-in">
            <p className="ft-eyebrow">THE MAGICAL DAY</p>
            <h2 className="ft-title">Menuju Hari Bahagia</h2>
            <Countdown target={inv.event_date} />
            <p className="ft-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="ft-sec ft-story">
            <Head eyebrow="A FAIRYTALE STORYBOOK">Kisah Cinta Kami</Head>
            <ol className="ft-trail">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="ft-node" aria-hidden="true"><FtBloom kind={["rose", "wild", "peony", "rosel"][i % 4]} /></span>
                    <div className="ft-page">
                      <span className="ft-page-no" aria-hidden="true">{ROMAN[i]}</span>
                      {ph && <div className="ft-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
                      <small>Chapter {ROMAN[i]}</small>
                      <p>{line}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <FtCastleMini className="ft-trail-end" />
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="ft-sec ft-gallery" id="galeri">
            <FtSparkles n={10} />
            <Head eyebrow="ROYAL MEMORY GALLERY">Galeri Foto</Head>
            <FairytaleCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="ft-sec ft-calsec">
          <p className="ft-eyebrow">SAVE THE DATE</p>
          <h2 className="ft-title">Wedding Calendar</h2>
          <FtDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA ============ */}
        <section className="ft-sec ft-event" id="acara">
          <FtSteps className="ft-event-steps" />
          <Head eyebrow="ROYAL WEDDING HALL">Akad &amp; Resepsi</Head>
          <EventCard title="Akad Nikah" note="Janji Suci" side="a" />
          <EventCard title="Resepsi" note="Perayaan Kerajaan" side="b" />
        </section>

        {inv.maps_embed_url && (
          <section className="ft-sec ft-map">
            <Head eyebrow="THE ROAD TO THE CASTLE">Peta Lokasi</Head>
            <div className="ft-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="ft-sec ft-dress">
            <p className="ft-eyebrow">ROYAL ETIQUETTE</p>
            <h2 className="ft-title">Dress Code</h2>
            <FtDivider />
            <p className="ft-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="ft-sec ft-rsvp" id="rsvp">
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="ft-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="ft-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="ft-sec ft-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="ft-wish-list">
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
          <section className="ft-sec ft-gift">
            <FtGift />
            <Head eyebrow="ROYAL GIFT ROOM">Wedding Gift</Head>
            <p className="ft-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="ft-bankcard">
                <FtCrown className="ft-bank-crown" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="ft-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="ft-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="ft-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="ft-sec ft-finale">
          <FtScene className="ft-finale-scene" />
          <FtSparkles n={16} />
          <FtPetals n={10} />
          <FtBfly className="ft-bf s3" />
          <div className="ft-finale-in">
            <p className="ft-eyebrow">THE END OF OUR FAIRYTALE</p>
            <h2 className="ft-title">Terima Kasih</h2>
            <p className="ft-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <p className="ft-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
            <p className="ft-forever">And They Begin Their Forever</p>
          </div>
        </section>
      </main>
    </div>
  );
}
