import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import SakuraCarousel from "./SakuraCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { SkDefs, SkScene, SkBranch, SkDivider, SkMono, SkGift, SkFan, SkCrane, SkLantern, SkBloom, SkPetals, SkIcon } from "./SakuraArt";

// Tema Sakura Serenity (Japanese Spring Wedding). Ilustrasi taman sakura, Fuji, jembatan merah, kolam,
// lentera, bangau, dan sensu hanyalah SVG dekoratif. Semua data berasal dari undangan (Supabase):
// nama, foto mempelai (groom_photo_url / bride_photo_url), cover_photo_url, galeri, tanggal, lokasi, rekening, cerita.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children }) {
  return (
    <div className="sk-head">
      {eyebrow && <p className="sk-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <SkDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="sk-opening-copy">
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
    <div className="sk-cal" aria-label="Kalender tanggal acara">
      <div className="sk-cal-month">{title}<small>{year}</small></div>
      <div className="sk-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Foto dalam bingkai lingkaran bertepi pink-emas dengan bunga sakura.
function Ring({ url, initial, name, cls = "" }) {
  return (
    <div className={`sk-ring ${cls}`}>
      <div className="sk-ring-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <SkBloom className="sk-ring-b a" />
      <SkBloom className="sk-ring-b b" w />
      <SkBloom className="sk-ring-b c" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`sk-prof ${side}`}>
      <div className="sk-prof-photo" data-par="0.03">
        <SkFan className="sk-prof-fan" />
        <Ring url={photoUrl} initial={initial} name={nick} cls="big" />
      </div>
      <small>{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="sk-nick">{nick}</p>}
      {parents && <p className="sk-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function SakuraSerenityLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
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
      <div className={`sk-pair one ${cls}`}>
        <figure><Ring url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /><figcaption>{inv.groom_name} &amp; {inv.bride_name}</figcaption></figure>
      </div>
    ) : (
      <div className={`sk-pair ${cls}`}>
        <figure><Ring url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /><figcaption>{inv.groom_name}</figcaption></figure>
        <figure><Ring url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /><figcaption>{inv.bride_name}</figcaption></figure>
      </div>
    );

  const EventCard = ({ title, kanji, side }) => (
    <div className={`sk-card ${side}`}>
      <SkBloom className="sk-card-b tl" /><SkBloom className="sk-card-b br" w />
      <span className="sk-card-kanji" aria-hidden="true">{kanji}</span>
      <h3>{title}</h3>
      <div className="sk-card-row"><SkIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
      <div className="sk-card-row"><SkIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
      <div className="sk-card-row"><SkIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
      {inv.maps_url && <a className="sk-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
    </div>
  );

  return (
    <div className="sk">
      <SkDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="sk-hero">
        <SkScene className="sk-hero-scene" />
        <SkBranch className="sk-br tl" />
        <SkBranch className="sk-br tr" />
        <SkPetals n={12} />
        <div className="sk-hero-body">
          <p className="sk-kicker">Wedding Invitation</p>
          <Pair cls="pc" />
          <h1 className="sk-names"><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
          <p className="sk-date">{dateLabel} WIB</p>
          <div className="sk-spacer" />
          {guestName && (
            <div className="sk-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <OpenButton target="sk-content" />
        </div>
      </header>

      <main id="sk-content">
        {/* ============ PEMBUKA ============ */}
        <section className="sk-sec sk-open">
          <SkBranch className="sk-br tl" dense={false} />
          <SkMono a={gInit} b={bInit} className="sk-open-mono" />
          <p className="sk-eyebrow">UNDANGAN PERNIKAHAN</p>
          <h2 className="sk-title">Sakura Serenity</h2>
          <SkDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="sk-quote">{quoteLines[0]}</blockquote>}
          <div className="sk-open-art" aria-hidden="true"><SkCrane className="sk-open-crane" /><div className="sk-wave" /></div>
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="sk-sec sk-couple" id="mempelai">
          <SkBranch className="sk-br tr" dense={false} />
          <Head eyebrow="JAPANESE GARDEN PORTRAIT">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="sk-amp" aria-hidden="true"><SkBloom /><span>&amp;</span><SkBloom w /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="sk-sec sk-count">
          <SkScene className="sk-count-scene" bridge={false} />
          <SkPetals n={8} />
          <div className="sk-count-in">
            <p className="sk-eyebrow">SPRING IS COMING</p>
            <h2 className="sk-title">Menuju Hari Bahagia</h2>
            <Countdown target={inv.event_date} />
            <p className="sk-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="sk-sec sk-story">
            <Head eyebrow="JAPANESE SPRING JOURNAL">Kisah Cinta Kami</Head>
            <ol className="sk-journal">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="sk-node" aria-hidden="true"><SkBloom w={i % 2 === 1} /></span>
                    <div className="sk-page">
                      <i className="sk-tape" aria-hidden="true" />
                      {ph && <div className="sk-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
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
          <section className="sk-sec sk-gallery" id="galeri">
            <SkBranch className="sk-br tl" dense={false} />
            <Head eyebrow="SAKURA PHOTO EXHIBITION">Galeri Foto</Head>
            <SakuraCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="sk-sec sk-calsec">
          <div className="sk-wave band" aria-hidden="true" />
          <p className="sk-eyebrow">MARK THE DATE</p>
          <h2 className="sk-title">Wedding Calendar</h2>
          <SkDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA ============ */}
        <section className="sk-sec sk-event" id="acara">
          <Head eyebrow="JAPANESE WEDDING CEREMONY">Akad &amp; Resepsi</Head>
          <EventCard title="Akad Nikah" kanji="結" side="a" />
          <EventCard title="Resepsi" kanji="祝" side="b" />
          <SkLantern className="sk-event-lan l" /><SkLantern className="sk-event-lan r" />
        </section>

        {inv.maps_embed_url && (
          <section className="sk-sec sk-map">
            <Head eyebrow="LOCATION">Peta Lokasi</Head>
            <div className="sk-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="sk-sec sk-dress">
            <p className="sk-eyebrow">WEDDING ETIQUETTE</p>
            <h2 className="sk-title">Dress Code</h2>
            <SkDivider />
            <p className="sk-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="sk-sec sk-rsvp" id="rsvp">
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="sk-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="sk-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="sk-sec sk-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="sk-wish-list">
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
          <section className="sk-sec sk-gift">
            <SkGift />
            <Head eyebrow="JAPANESE GIFT BOX">Wedding Gift</Head>
            <p className="sk-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="sk-bankcard">
                <SkBloom className="sk-bank-b" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="sk-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="sk-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="sk-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="sk-sec sk-finale">
          <SkScene className="sk-finale-scene" />
          <SkPetals n={14} />
          <div className="sk-finale-in">
            <p className="sk-eyebrow">THE END OF OUR SPRING STORY</p>
            <h2 className="sk-title">Terima Kasih</h2>
            <p className="sk-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <p className="sk-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
