import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import AnimeCarousel from "./AnimeCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { AniDefs, AniScene, AniMeadow, AniCouple, AniSpirit, AniBfly, AniFlies, AniPetals, AniDivider, AniMono, AniIcon } from "./AnimeArt";

// Tema Enchanted Anime (Romantic Japanese Fantasy Animation Wedding).
// Ilustrasi (langit, bukit, rumah, pohon, pasangan anime, roh taman) orisinal berupa SVG dan hanya menjadi
// elemen visual tambahan. Semua data dari undangan: foto mempelai (groom_photo_url / bride_photo_url),
// cover_photo_url, tabel galeri, nama, tanggal, lokasi, rekening, dan cerita.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const FRAMES = ["oval", "card", "arch", "blob"];

function Head({ eyebrow, children, light }) {
  return (
    <div className={`an-head${light ? " light" : ""}`}>
      {eyebrow && <p className="an-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <AniDivider className="an-head-div" />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="an-opening-copy">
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
    <div className="an-cal" aria-label="Kalender tanggal acara">
      <div className="an-cal-month">{title}<small>{year}</small></div>
      <div className="an-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Foto mempelai dalam bingkai oval dengan bunga; bila foto belum diunggah, bingkai menampilkan inisial.
function Portrait({ url, initial, name, cls = "" }) {
  return (
    <div className={`an-ptr ${cls}`}>
      <div className="an-ptr-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <svg className="an-ptr-fl a" viewBox="0 0 24 24" aria-hidden="true"><use href="#ani-flower" width="24" height="24" x="0" y="0" style={{ color: "#ffb3c1" }} /></svg>
      <svg className="an-ptr-fl b" viewBox="0 0 24 24" aria-hidden="true"><use href="#ani-flower" width="24" height="24" x="0" y="0" style={{ color: "#c9b6f0" }} /></svg>
      <svg className="an-ptr-fl c" viewBox="0 0 24 24" aria-hidden="true"><use href="#ani-flower" width="24" height="24" x="0" y="0" style={{ color: "#ffd37a" }} /></svg>
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`an-prof ${side}`}>
      <div data-par="0.03"><Portrait url={photoUrl} initial={initial} name={nick} cls="big" /></div>
      <div className="an-prof-text">
        <small>{role}</small>
        <h3>{full || nick}</h3>
        {full && full !== nick && <p className="an-nick">{nick}</p>}
        {parents && <p className="an-par">{parentLabel}<br /><strong>{parents}</strong></p>}
      </div>
    </article>
  );
}

export default function EnchantedAnimeLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const gInit = (inv.groom_name || "").trim().charAt(0).toUpperCase();
  const bInit = (inv.bride_name || "").trim().charAt(0).toUpperCase();
  // Cover & penutup: foto asli mempelai pria dan wanita (masing-masing bersama namanya).
  // Bila keduanya belum diunggah: foto cover; bila tidak ada, foto galeri pertama; bila tidak ada, inisial.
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
      <div className={`an-pair one ${cls}`}>
        <figure><Portrait url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /><figcaption>{inv.groom_name} &amp; {inv.bride_name}</figcaption></figure>
      </div>
    ) : (
      <div className={`an-pair ${cls}`}>
        <figure><Portrait url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /><figcaption>{inv.groom_name}</figcaption></figure>
        <figure><Portrait url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /><figcaption>{inv.bride_name}</figcaption></figure>
      </div>
    );

  return (
    <div className="an">
      <AniDefs />
      <FloralParallax />

      {/* ============ COVER: THE BEGINNING OF OUR STORY ============ */}
      <header className="an-cover">
        <AniScene className="an-cover-scene" />
        <div className="an-cover-spirit" aria-hidden="true"><AniSpirit /></div>
        <AniBfly className="an-bf b1" />
        <AniBfly className="an-bf b2" />
        <AniFlies n={9} />
        <AniPetals n={6} />
        <div className="an-cover-body">
          <p className="an-kicker">The Beginning of Our Story</p>
          <Pair cls="pc" />
          <h1 className="an-names"><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
          <p className="an-date">{dateLabel} WIB</p>
          <div className="an-cover-couple" aria-hidden="true"><AniCouple /></div>
          {guestName && (
            <div className="an-guest">
              <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
              <strong>{guestName}</strong>
            </div>
          )}
          <OpenButton target="an-content" />
        </div>
        <AniMeadow className="an-cover-meadow" />
      </header>

      <main id="an-content">
        {/* ============ OPENING ============ */}
        <section className="an-sec an-open">
          <AniBfly className="an-bf s1" />
          <p className="an-eyebrow">CHAPTER ONE</p>
          <h2 className="an-display">Undangan Pernikahan</h2>
          <AniDivider className="an-head-div" />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="an-quote">{quoteLines[0]}</blockquote>}
          <div className="an-spirit-s"><AniSpirit /></div>
        </section>

        {/* ============ MEMPELAI: OUR MAIN CHARACTERS ============ */}
        <section className="an-sec an-couple" id="mempelai">
          <Head eyebrow="OUR MAIN CHARACTERS">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="an-amp" aria-hidden="true"><AniCouple /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
          <AniMeadow className="an-sec-meadow" />
        </section>

        {/* ============ COUNTDOWN: THE SPECIAL DAY ============ */}
        <section className="an-sec an-count">
          <AniScene className="an-count-scene" house={false} />
          <AniFlies n={8} />
          <AniBfly className="an-bf s2" />
          <div className="an-count-in">
            <p className="an-eyebrow">THE SPECIAL DAY</p>
            <h2 className="an-display">Menuju Hari Bahagia</h2>
            <Countdown target={inv.event_date} />
            <p className="an-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY: A ROMANTIC JOURNEY ============ */}
        {story.length > 0 && (
          <section className="an-sec an-story">
            <Head eyebrow="A ROMANTIC JOURNEY">Kisah Cinta Kami</Head>
            <ol className="an-trail">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={`${i % 2 ? "r" : "l"} f-${FRAMES[i % FRAMES.length]}`}>
                    <span className="an-stop" aria-hidden="true">{ROMAN[i]}</span>
                    {ph && <div className="an-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
                    <div className="an-chap-text"><small>Chapter {ROMAN[i]}</small><p>{line}</p></div>
                    <svg className="an-chap-deco" viewBox="0 0 160 200" aria-hidden="true"><use href={i % 3 === 1 ? "#ani-house" : "#ani-tree"} width="160" height={i % 3 === 1 ? 116 : 200} /></svg>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* ============ GALERI: OUR ANIME STORYBOOK ============ */}
        {photos?.length > 0 && (
          <section className="an-sec an-gallery" id="galeri">
            <AniFlies n={7} />
            <Head eyebrow="OUR ANIME STORYBOOK" light>Momen Berharga</Head>
            <AnimeCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="an-sec an-calsec">
          <p className="an-eyebrow">MARK THE DATE</p>
          <h2 className="an-display">Wedding Calendar</h2>
          <AniDivider className="an-head-div" />
          <Calendar date={inv.event_date} />
          <p className="an-note">Kami menantikan kehadiran dan doa restu Anda.</p>
        </section>

        {/* ============ ACARA: THE CELEBRATION ============ */}
        <section className="an-sec an-event" id="acara">
          <Head eyebrow="THE CELEBRATION">Akad &amp; Resepsi</Head>
          <div className="an-card">
            <div className="an-card-house" aria-hidden="true"><svg viewBox="0 0 180 130"><use href="#ani-house" width="180" height="130" /></svg></div>
            <div className="an-card-row"><AniIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
            <div className="an-card-row"><AniIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
            <div className="an-card-row"><AniIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
            {inv.maps_url && <a className="an-btn" href={inv.maps_url} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.4" /></svg>Buka Google Maps</a>}
          </div>
        </section>

        {/* ============ PETA ============ */}
        {inv.maps_embed_url && (
          <section className="an-sec an-map">
            <Head eyebrow="THE WAY TO THE CELEBRATION">Lokasi</Head>
            <div className="an-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {/* ============ DRESS CODE (jika ada) ============ */}
        {inv.dress_code && (
          <section className="an-sec an-dress">
            <p className="an-eyebrow">WEDDING ETIQUETTE</p>
            <h2 className="an-display">Dress Code</h2>
            <AniDivider className="an-head-div" />
            <p className="an-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="an-sec an-rsvp" id="rsvp">
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="an-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="an-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {/* ============ WISHES ============ */}
        {wishes?.length > 0 && (
          <section className="an-sec an-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="an-wishes wishes">
              {wishes.map((w, i) => (
                <article key={w.id} style={{ "--tilt": `${i % 2 ? 0.8 : -0.8}deg` }}>
                  <p>{w.message}</p>
                  <footer><strong>{w.guest_name}</strong><small>{w.attendance === "hadir" ? "Hadir" : w.attendance === "tidak_hadir" ? "Tidak hadir" : "Belum pasti"}</small></footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============ HADIAH (jika ada) ============ */}
        {hasGift && (
          <section className="an-sec an-gift">
            <Head eyebrow="TANDA KASIH">Wedding Gift</Head>
            <p className="an-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="an-bankcard">
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="an-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="an-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="an-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP: THE END OF OUR BEAUTIFUL STORY ============ */}
        <section className="an-sec an-close">
          <AniScene className="an-close-scene" />
          <AniFlies n={10} />
          <AniPetals n={6} />
          <div className="an-close-in">
            <AniMono a={gInit} b={bInit} className="an-close-mono" />
            <p className="an-eyebrow">THE END OF OUR BEAUTIFUL STORY</p>
            <h2 className="an-display">Terima Kasih</h2>
            <p className="an-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <p className="an-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
          </div>
          <div className="an-close-couple" aria-hidden="true"><AniCouple /></div>
          <AniMeadow className="an-close-meadow" />
        </section>
      </main>
    </div>
  );
}
