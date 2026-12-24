import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import NoorCarousel from "./NoorCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { NjDefs, NjCorner, NjLantern, NjSkyline, NjDivider, NjMono, NjGift, NjStar, NjRose, NjCrescent, NjMihrab, NjGlow, NjIcon } from "./NoorArt";

// Tema Noor Al-Jannah (Islamic Luxury Wedding). Pointed arch, mihrab, bintang delapan, arabesque, lentera, dan
// siluet masjid hanyalah SVG dekoratif. Semua data berasal dari undangan (Supabase). Teks Arab di tema ini hanya
// Basmalah, salam, dan doa pernikahan yang baku; ayat atau kutipan lain ditampilkan dari data undangan.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const BASMALAH = "\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u0651\u064e\u0647\u0650 \u0671\u0644\u0631\u0651\u064e\u062d\u0652\u0645\u064e\u0640\u0670\u0646\u0650 \u0671\u0644\u0631\u0651\u064e\u062d\u0650\u064a\u0645\u0650";
const SALAM = "\u0671\u0644\u0633\u0651\u064e\u0644\u064e\u0627\u0645\u064f \u0639\u064e\u0644\u064e\u064a\u0652\u0643\u064f\u0645\u0652 \u0648\u064e\u0631\u064e\u062d\u0652\u0645\u064e\u0629\u064f \u0671\u0644\u0644\u0651\u064e\u0670\u0647\u0650 \u0648\u064e\u0628\u064e\u0631\u064e\u0643\u064e\u0627\u062a\u064f\u0647\u064f";
const DOA = "\u0628\u064e\u0627\u0631\u064e\u0643\u064e \u0671\u0644\u0644\u0651\u064e\u0647\u064f \u0644\u064e\u0643\u064e \u0648\u064e\u0628\u064e\u0627\u0631\u064e\u0643\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0643\u064e \u0648\u064e\u062c\u064e\u0645\u064e\u0639\u064e \u0628\u064e\u064a\u0652\u0646\u064e\u0643\u064f\u0645\u064e\u0627 \u0641\u0650\u064a \u062e\u064e\u064a\u0652\u0631\u064d";

function Head({ eyebrow, children }) {
  return (
    <div className="nj-head">
      {eyebrow && <p className="nj-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <NjDivider />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="nj-opening-copy">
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
    <div className="nj-cal" aria-label="Kalender tanggal acara">
      <div className="nj-cal-month">{title}<small>{year}</small></div>
      <div className="nj-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Foto dalam bingkai pointed arch emas berlapis.
function Arch({ url, initial, name, cls = "" }) {
  return (
    <div className={`nj-arch ${cls}`}>
      <div className="nj-arch-img" style={url ? { backgroundImage: `url(${url})` } : undefined} role={url ? "img" : undefined} aria-label={url ? `Foto ${name}` : undefined}>
        {!url && <span>{initial}</span>}
      </div>
      <NjMihrab className="nj-arch-line" />
      <NjRose className="nj-arch-b a" />
      <NjStar className="nj-arch-b b" />
      <NjRose className="nj-arch-b c" />
    </div>
  );
}

function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`nj-prof ${side}`}>
      <div className="nj-prof-photo" data-par="0.03"><Arch url={photoUrl} initial={initial} name={nick} cls="big" /></div>
      <small>{role}</small>
      <h3>{full || nick}</h3>
      {full && full !== nick && <p className="nj-nick">{nick}</p>}
      {parents && <p className="nj-par">{parentLabel}<br /><strong>{parents}</strong></p>}
    </article>
  );
}

export default function NoorAlJannahLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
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
      <div className={`nj-pair one ${cls}`}>
        <figure><Arch url={single} initial={`${gInit}&${bInit}`} name={`${inv.groom_name} dan ${inv.bride_name}`} /><figcaption>{inv.groom_name} &amp; {inv.bride_name}</figcaption></figure>
      </div>
    ) : (
      <div className={`nj-pair ${cls}`}>
        <figure><Arch url={inv.groom_photo_url} initial={gInit} name={inv.groom_name} /><figcaption>{inv.groom_name}</figcaption></figure>
        <figure><Arch url={inv.bride_photo_url} initial={bInit} name={inv.bride_name} /><figcaption>{inv.bride_name}</figcaption></figure>
      </div>
    );

  const EventCard = ({ title, note, side }) => (
    <div className={`nj-card ${side}`}>
      <div className="nj-card-in">
        <NjCrescent className="nj-card-cr" />
        <h3>{title}</h3>
        <p className="nj-card-note">{note}</p>
        <div className="nj-card-row"><NjIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
        <div className="nj-card-row"><NjIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
        <div className="nj-card-row"><NjIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
        {inv.maps_url && <a className="nj-btn" href={inv.maps_url} target="_blank" rel="noreferrer">Petunjuk Lokasi</a>}
      </div>
    </div>
  );

  return (
    <div className="nj">
      <NjDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="nj-hero">
        <div className="nj-hero-halo" aria-hidden="true" />
        <NjMihrab className="nj-hero-mihrab" />
        <NjCorner className="nj-hc tl" /><NjCorner className="nj-hc tr" rose={false} />
        <NjLantern className="nj-hl l" /><NjLantern className="nj-hl r" style={{ animationDelay: "-2.2s" }} />
        <NjSkyline className="nj-hero-sky" />
        <NjGlow n={14} />
        <div className="nj-hero-body">
          <p className="nj-bismillah" dir="rtl" lang="ar">{BASMALAH}</p>
          <p className="nj-kicker">Wedding Invitation</p>
          <Pair cls="pc" />
          <h1 className="nj-names"><span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span></h1>
          <p className="nj-date">{dateLabel} WIB</p>
          {guestName && (
            <div className="nj-guest"><small>Kepada Yth. Bapak/Ibu/Saudara/i</small><strong>{guestName}</strong></div>
          )}
          <div className="nj-spacer" />
          <OpenButton target="nj-content" />
        </div>
      </header>

      <main id="nj-content">
        {/* ============ PEMBUKA ============ */}
        <section className="nj-sec nj-open">
          <div className="nj-orn tl" data-par="0.05"><NjCorner /></div>
          <div className="nj-orn br" data-par="-0.05"><NjCorner rose={false} /></div>
          <NjMono a={gInit} b={bInit} className="nj-open-mono" />
          <p className="nj-ar-greet" dir="rtl" lang="ar">{SALAM}</p>
          <p className="nj-eyebrow">ASSALAMU&apos;ALAIKUM WARAHMATULLAHI WABARAKATUH</p>
          <h2 className="nj-title">Undangan Pernikahan</h2>
          <NjDivider />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="nj-quote">{quoteLines[0]}</blockquote>}
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="nj-sec nj-couple" id="mempelai">
          <Head eyebrow="ISLAMIC ROYAL PORTRAIT">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="nj-amp" aria-hidden="true"><NjStar /><span>&amp;</span><NjStar /></div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="nj-sec nj-count">
          <NjLantern className="nj-cl l" /><NjLantern className="nj-cl r" style={{ animationDelay: "-1.8s" }} />
          <NjSkyline className="nj-count-sky" />
          <NjGlow n={10} />
          <div className="nj-count-in">
            <p className="nj-eyebrow">MENUJU HARI BAHAGIA</p>
            <h2 className="nj-title">Hitung Mundur</h2>
            <Countdown target={inv.event_date} />
            <p className="nj-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
          </div>
        </section>

        {/* ============ LOVE STORY ============ */}
        {story.length > 0 && (
          <section className="nj-sec nj-story">
            <Head eyebrow="ISLAMIC LOVE JOURNAL">Kisah Cinta Kami</Head>
            <ol className="nj-line">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={i % 2 ? "r" : "l"}>
                    <span className="nj-node" aria-hidden="true"><NjStar /></span>
                    <div className="nj-panel">
                      {ph && <div className="nj-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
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
          <section className="nj-sec nj-gallery" id="galeri">
            <NjGlow n={8} />
            <Head eyebrow="ISLAMIC ROYAL GALLERY">Galeri Foto</Head>
            <NoorCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="nj-sec nj-calsec">
          <p className="nj-eyebrow">SAVE THE DATE</p>
          <h2 className="nj-title">Wedding Calendar</h2>
          <NjDivider />
          <Calendar date={inv.event_date} />
        </section>

        {/* ============ ACARA ============ */}
        <section className="nj-sec nj-event" id="acara">
          <NjLantern className="nj-el l" /><NjLantern className="nj-el r" style={{ animationDelay: "-2.6s" }} />
          <Head eyebrow="ROYAL ISLAMIC CEREMONY">Akad &amp; Resepsi</Head>
          <EventCard title="Akad Nikah" note="Ijab &amp; Qabul" side="a" />
          <EventCard title="Resepsi" note="Walimatul &apos;Ursy" side="b" />
        </section>

        {inv.maps_embed_url && (
          <section className="nj-sec nj-map">
            <Head eyebrow="LOCATION">Peta Lokasi</Head>
            <div className="nj-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {inv.dress_code && (
          <section className="nj-sec nj-dress">
            <p className="nj-eyebrow">WEDDING ETIQUETTE</p>
            <h2 className="nj-title">Dress Code</h2>
            <NjDivider />
            <p className="nj-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="nj-sec nj-rsvp" id="rsvp">
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="nj-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="nj-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {wishes?.length > 0 && (
          <section className="nj-sec nj-wishes-sec">
            <Head eyebrow="WITH LOVE &amp; DOA">Wedding Wishes</Head>
            <div className="nj-wish-list">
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
          <section className="nj-sec nj-gift">
            <NjGift />
            <Head eyebrow="ROYAL GIFT">Wedding Gift</Head>
            <p className="nj-note">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="nj-bankcard">
                <NjStar className="nj-bank-st" />
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="nj-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="nj-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="nj-note">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="nj-sec nj-finale">
          <NjMihrab className="nj-fin-mihrab" />
          <NjCorner className="nj-hc tl" /><NjCorner className="nj-hc tr" rose={false} />
          <NjLantern className="nj-fl l" /><NjLantern className="nj-fl r" style={{ animationDelay: "-2s" }} />
          <NjSkyline className="nj-finale-sky" />
          <NjGlow n={12} />
          <div className="nj-finale-in">
            <p className="nj-eyebrow">JAZAKUMULLAHU KHAIRAN</p>
            <h2 className="nj-title">Terima Kasih</h2>
            <p className="nj-note">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
            <Pair cls="px" />
            <p className="nj-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
            <p className="nj-doa-ar" dir="rtl" lang="ar">{DOA}</p>
            <p className="nj-doa-id">&ldquo;Semoga Allah memberkahimu, melimpahkan keberkahan atasmu, dan mengumpulkan kalian berdua dalam kebaikan.&rdquo;</p>
            <p className="nj-wassalam">Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh</p>
          </div>
        </section>
      </main>
    </div>
  );
}
