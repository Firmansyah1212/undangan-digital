import Countdown from "./Countdown";
import RsvpForm from "./RsvpForm";
import OpenButton from "./OpenButton";
import SageCarousel from "./SageCarousel";
import FloralParallax from "./FloralParallax";
import CopyButton from "./CopyButton";
import { BotDefs, BotCluster, BotSprig, BotSpray, BotDivider, BotMono, GoldIcon } from "./BotanicalArt";

// Tema Sage Botanical (Luxury Garden Wedding). Semua data dari undangan:
// cover_photo_url (foto pasangan), groom_photo_url / bride_photo_url (foto tiap mempelai), tabel galeri.
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Head({ eyebrow, children, light }) {
  return (
    <div className={`sb-head${light ? " light" : ""}`}>
      {eyebrow && <p className="sb-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <BotDivider className="sb-head-div" />
    </div>
  );
}

function Opening({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="sb-opening-copy">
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
    <div className="sb-cal" aria-label="Kalender tanggal acara">
      <div className="sb-cal-month">{title}<small>{year}</small></div>
      <div className="sb-cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((x) => <b key={x}>{x}</b>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => <span key={i} className={i + 1 === day ? "on" : ""}>{i + 1}</span>)}
      </div>
    </div>
  );
}

// Profil: foto besar tepat di atas nama pemiliknya; bila foto belum diunggah, bingkai menampilkan inisial.
function Profile({ side, photoUrl, initial, role, nick, full, parents, parentLabel }) {
  return (
    <article className={`sb-prof ${side}`}>
      <div className="sb-prof-photo-wrap" data-par="0.03">
        <div className="sb-prof-photo" style={photoUrl ? { backgroundImage: `url(${photoUrl})` } : undefined} role={photoUrl ? "img" : undefined} aria-label={photoUrl ? `Foto ${nick}` : undefined}>
          {!photoUrl && <span>{initial}</span>}
        </div>
        <BotSprig className="sb-prof-sprig a" />
        <BotSprig className="sb-prof-sprig b" />
      </div>
      <div className="sb-prof-text">
        <small>{role}</small>
        <h3>{full || nick}</h3>
        {full && full !== nick && <p className="sb-nick">{nick}</p>}
        {parents && <p className="sb-par">{parentLabel}<br /><strong>{parents}</strong></p>}
      </div>
    </article>
  );
}

export default function SageBotanicalLayout({ inv, guestName, dateLabel, openingBlocks, quoteLines, photos, wishes, evParts }) {
  const gInit = (inv.groom_name || "").trim().charAt(0).toUpperCase();
  const bInit = (inv.bride_name || "").trim().charAt(0).toUpperCase();
  // Foto cover: foto pasangan; bila tidak ada, gabungan foto pria + wanita; bila tidak ada, foto galeri pertama.
  const coverImgs = inv.cover_photo_url
    ? [inv.cover_photo_url]
    : inv.groom_photo_url && inv.bride_photo_url
      ? [inv.groom_photo_url, inv.bride_photo_url]
      : [inv.groom_photo_url || inv.bride_photo_url || photos?.[0]?.photo_url].filter(Boolean);
  const bank = inv.gift_bank_name || inv.bank_name;
  const account = inv.gift_account_number || inv.bank_account;
  const owner = inv.gift_account_name || inv.bank_account_name;
  const qr = inv.gift_qr_url || inv.qr_code_url;
  const giftAddress = inv.gift_address;
  const hasGift = !!(bank || account || owner || qr || giftAddress);
  const story = quoteLines.slice(0, 8);

  return (
    <div className="sb">
      <BotDefs />
      <FloralParallax />

      {/* ============ COVER ============ */}
      <header className="sb-cover">
        <div className="sb-cl tl" data-par="0.05"><BotCluster /></div>
        <div className="sb-cl br" data-par="-0.05"><BotCluster /></div>
        <BotMono a={gInit} b={bInit} className="sb-cover-mono" />
        <p className="sb-kicker">The Wedding of</p>
        <div className="sb-arch-wrap">
          <div className={`sb-arch-photo${coverImgs.length > 1 ? " duo" : ""}`} role={coverImgs.length ? "img" : undefined} aria-label={coverImgs.length ? `Foto ${inv.groom_name} dan ${inv.bride_name}` : undefined}>
            {coverImgs.length === 0 && <span>{gInit} &amp; {bInit}</span>}
            {coverImgs.map((u, i) => <i key={i} style={{ backgroundImage: `url(${u})` }} />)}
          </div>
          <BotSprig className="sb-arch-sprig l" />
          <BotSprig className="sb-arch-sprig r" />
        </div>
        <h1 className="sb-names">
          <span>{inv.groom_name}</span><i>&amp;</i><span>{inv.bride_name}</span>
        </h1>
        <p className="sb-date">{dateLabel} WIB</p>
        {guestName && (
          <div className="sb-guest">
            <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
            <strong>{guestName}</strong>
          </div>
        )}
        <OpenButton target="sb-content" />
      </header>

      <main id="sb-content">
        {/* ============ OPENING ============ */}
        <section className="sb-sec sb-open">
          <div className="sb-corner tl" data-par="0.06"><BotCluster /></div>
          <p className="sb-eyebrow">DENGAN PENUH SYUKUR</p>
          <h2 className="sb-display">Undangan Pernikahan</h2>
          <BotDivider className="sb-head-div" />
          <Opening blocks={openingBlocks} />
          {quoteLines[0] && <blockquote className="sb-quote">{quoteLines[0]}</blockquote>}
        </section>

        {/* ============ MEMPELAI ============ */}
        <section className="sb-sec sb-couple" id="mempelai">
          <Head eyebrow="THE BRIDE & GROOM">Mempelai</Head>
          <Profile side="g" photoUrl={inv.groom_photo_url} initial={gInit} role="Mempelai Pria" nick={inv.groom_name} full={inv.groom_full_name} parents={inv.groom_parents} parentLabel="Putra dari" />
          <div className="sb-amp" aria-hidden="true">&amp;</div>
          <Profile side="b" photoUrl={inv.bride_photo_url} initial={bInit} role="Mempelai Wanita" nick={inv.bride_name} full={inv.bride_full_name} parents={inv.bride_parents} parentLabel="Putri dari" />
        </section>

        {/* ============ COUNTDOWN ============ */}
        <section className="sb-sec sb-count">
          <div className="sb-corner tl small" data-par="0.06"><BotCluster /></div>
          <div className="sb-corner tr small" data-par="0.06"><BotCluster /></div>
          <p className="sb-eyebrow">SAVE THE DATE</p>
          <h2 className="sb-display">Menuju Hari Bahagia</h2>
          <Countdown target={inv.event_date} />
          <p className="sb-count-date">{evParts.hari}, {evParts.tgl} {evParts.bulan}</p>
        </section>

        {/* ============ LOVE STORY (batang tanaman) ============ */}
        {story.length > 0 && (
          <section className="sb-sec sb-story">
            <Head eyebrow="OUR LOVE STORY">Kisah Cinta Kami</Head>
            <ol className="sb-stem">
              {story.map((line, i) => {
                const ph = photos?.length ? photos[i % photos.length] : null;
                return (
                  <li key={i} className={`${i % 2 ? "r" : "l"} ${i % 2 ? "sage" : "ivory"}`}>
                    <span className="sb-knot" aria-hidden="true">{ROMAN[i]}</span>
                    {ph && <div className="sb-chap-photo" style={{ backgroundImage: `url(${ph.photo_url})` }} role="img" aria-label={`Foto kisah ${ROMAN[i]}`} />}
                    <div className="sb-chap-text"><small>Chapter {ROMAN[i]}</small><p>{line}</p></div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* ============ GALERI ============ */}
        {photos?.length > 0 && (
          <section className="sb-sec sb-gallery" id="galeri">
            <div className="sb-corner tl small" data-par="0.06"><BotCluster /></div>
            <div className="sb-corner tr small" data-par="0.06"><BotCluster /></div>
            <Head eyebrow="THE WEDDING GALLERY" light>Momen Berharga</Head>
            <SageCarousel photos={photos} />
          </section>
        )}

        {/* ============ KALENDER ============ */}
        <section className="sb-sec sb-calsec">
          <p className="sb-eyebrow">MARK THE DATE</p>
          <h2 className="sb-display">Wedding Calendar</h2>
          <BotDivider className="sb-head-div" />
          <Calendar date={inv.event_date} />
          <p className="sb-note">Kami menantikan kehadiran dan doa restu Anda.</p>
        </section>

        {/* ============ ACARA ============ */}
        <section className="sb-sec sb-event" id="acara">
          <Head eyebrow="THE CELEBRATION">Akad &amp; Resepsi</Head>
          <div className="sb-card">
            <BotSprig className="sb-card-sprig tl" />
            <BotSprig className="sb-card-sprig br" />
            <div className="sb-card-row"><GoldIcon kind="cal" /><div><small>TANGGAL</small><b>{evParts.hari}, {evParts.tgl} {evParts.bulan}</b></div></div>
            <div className="sb-card-row"><GoldIcon kind="clock" /><div><small>PUKUL</small><b>{evParts.jam} WIB</b></div></div>
            <div className="sb-card-row"><GoldIcon kind="pin" /><div><small>TEMPAT</small><b>{inv.venue_name || "Tempat Acara"}</b>{inv.venue_address && <p>{inv.venue_address}</p>}</div></div>
            {inv.maps_url && <a className="sb-btn" href={inv.maps_url} target="_blank" rel="noreferrer">BUKA GOOGLE MAPS</a>}
          </div>
        </section>

        {/* ============ PETA ============ */}
        {inv.maps_embed_url && (
          <section className="sb-sec sb-map">
            <Head eyebrow="ARAH MENUJU ACARA">Lokasi</Head>
            <div className="sb-map-frame"><iframe title="Peta lokasi acara" src={inv.maps_embed_url} loading="lazy" /></div>
          </section>
        )}

        {/* ============ DRESS CODE (jika ada) ============ */}
        {inv.dress_code && (
          <section className="sb-sec sb-dress">
            <p className="sb-eyebrow">WEDDING ETIQUETTE</p>
            <h2 className="sb-display">Dress Code</h2>
            <BotDivider className="sb-head-div" />
            <p className="sb-dress-text">{inv.dress_code}</p>
          </section>
        )}

        {/* ============ RSVP ============ */}
        <section className="sb-sec sb-rsvp" id="rsvp">
          <Head eyebrow="KONFIRMASI KEHADIRAN">RSVP</Head>
          <p className="sb-note">Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
          <div className="sb-form"><RsvpForm slug={inv.slug} defaultName={guestName} /></div>
        </section>

        {/* ============ WISHES ============ */}
        {wishes?.length > 0 && (
          <section className="sb-sec sb-wishes-sec">
            <Head eyebrow="WITH LOVE">Wedding Wishes</Head>
            <div className="sb-wishes wishes">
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
          <section className="sb-sec sb-gift">
            <Head eyebrow="TANDA KASIH" light>Wedding Gift</Head>
            <p className="sb-note light">Doa restu Anda adalah hadiah terindah. Bila berkenan berbagi tanda kasih, informasi berikut dapat digunakan.</p>
            {(bank || account || owner) && (
              <div className="sb-bankcard">
                <small>{bank || "TRANSFER"}</small>
                {account && <b>{account}</b>}
                {owner && <em>{owner}</em>}
              </div>
            )}
            {account && <CopyButton className="sb-copy" text={String(account)} label="Salin Nomor Rekening" />}
            {qr && (
              <div className="sb-qr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="Kode QR hadiah pernikahan" loading="lazy" />
              </div>
            )}
            {giftAddress && <p className="sb-note light">Alamat pengiriman: {giftAddress}</p>}
          </section>
        )}

        {/* ============ PENUTUP ============ */}
        <section className="sb-sec sb-close">
          <BotMono a={gInit} b={bInit} className="sb-close-mono" />
          <p className="sb-eyebrow">TERIMA KASIH</p>
          <h2 className="sb-display">Sampai Jumpa di Hari Bahagia</h2>
          <p className="sb-note light">Merupakan kebahagiaan dan kehormatan bagi kami atas kehadiran serta doa restu Anda.</p>
          <p className="sb-sign">{inv.groom_name} <i>&amp;</i> {inv.bride_name}</p>
          <BotDivider className="sb-head-div" />
          <div className="sb-close-spray" data-par="-0.04"><BotSpray /></div>
        </section>
      </main>
    </div>
  );
}
