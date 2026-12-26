import { notFound } from "next/navigation";
import { supabasePublic } from "@/lib/supabase";
import { DEFAULT_QUOTE } from "@/lib/site";
import { getTheme, resolveTheme } from "@/lib/themes";
import Countdown from "./Countdown";
import MusicPlayer from "./MusicPlayer";
import RsvpForm from "./RsvpForm";
import Particles from "./Particles";
import Reveal from "./Reveal";
import OpenButton from "./OpenButton";
import Gallery from "./Gallery";
import Curtain from "./Curtain";
import Envelope from "./Envelope";
import ScrollGate from "./ScrollGate";
import LuxNav from "./LuxNav";
import DistinctLayout from "./DistinctLayout";
import DarkRedLayout from "./DarkRedLayout";
import EmeraldRoyalLayout from "./EmeraldRoyalLayout";
import FloralRoyaleLayout from "./FloralRoyaleLayout";
import WhiteClassicLayout from "./WhiteClassicLayout";
import BlueSerenityLayout from "./BlueSerenityLayout";
import SageBotanicalLayout from "./SageBotanicalLayout";
import EnchantedAnimeLayout from "./EnchantedAnimeLayout";
import ObsidianRoyaleLayout from "./ObsidianRoyaleLayout";
import SakuraSerenityLayout from "./SakuraSerenityLayout";
import EnchantedFairytaleLayout from "./EnchantedFairytaleLayout";
import NoorAlJannahLayout from "./NoorAlJannahLayout";
import FrenchChateauLayout from "./FrenchChateauLayout";
import DoubleHappinessLayout from "./DoubleHappinessLayout";
import EnchantedForestLayout from "./EnchantedForestLayout";
import MasqueradeLayout from "./MasqueradeLayout";
import PromoFooter from "./PromoFooter";

export const revalidate = 0; // selalu ambil data terbaru (ucapan baru langsung tampil)

async function getData(slug) {
  const db = supabasePublic();
  const { data: inv } = await db
    .from("invitations")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (!inv) return null;

  const [{ data: photos }, { data: wishes }] = await Promise.all([
    db.from("gallery").select("id, photo_url").eq("invitation_id", inv.id).order("sort_order"),
    db
      .from("rsvps")
      .select("id, guest_name, attendance, message, created_at")
      .eq("invitation_id", inv.id)
      .not("message", "is", null)
      .neq("message", "")
      .order("created_at", { ascending: false })
      .limit(50),
  ]);
  return { inv, photos: photos ?? [], wishes: wishes ?? [] };
}

// Pecah kata pembuka per baris: baris Arab -> ayat (kanan-ke-kiri, besar),
// baris diawali "—" / "Q.S." -> sumber, selain itu -> terjemahan/teks biasa.
function parseOpening(text) {
  if (!text) return [];
  return String(text)
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const letters = line.replace(/[\s\d\p{P}]/gu, "");
      const arabic = (line.match(/[\u0600-\u06FF\u0750-\u077F]/g) || []).length;
      if (letters.length && arabic / letters.length > 0.5) return { type: "ar", text: line };
      if (/^(—|–|-\s|Q\.?\s?S\.?\b|QS\b)/i.test(line)) return { type: "ref", text: line.replace(/^[-–—]\s*/, "— ") };
      return { type: "id", text: line };
    });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getData(slug);
  if (!data) return {};
  return {
    title: `Undangan ${data.inv.groom_name} & ${data.inv.bride_name}`,
    openGraph: { images: data.inv.cover_photo_url ? [data.inv.cover_photo_url] : [] },
  };
}

export default async function InvitationPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const data = await getData(slug);
  if (!data) notFound();

  const { inv, photos, wishes } = data;

  // Pratinjau katalog: ?theme=<id> hanya berlaku di undangan contoh (undangan bercentang demo di admin).
  const isDemo = inv.is_demo === true;
  const requested = isDemo && typeof sp?.theme === "string" ? sp.theme : inv.theme;
  let theme = resolveTheme(requested);

  const meta = getTheme(theme);
  const premium = meta?.tier === "premium";
  const skipIntro = isDemo && sp?.preview === "1"; // thumbnail katalog tidak menampilkan tirai
  const wrapClass = [
    "wrap",
    `theme-${theme}`,
    premium ? "premium" : theme !== "classic" ? "themed" : "",
    !premium && meta?.fx?.shimmer ? "shimmer" : "",
    meta?.vary ? "fx-vary" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const openingBlocks = parseOpening(inv.opening_text);
  const quoteLines = inv.quote_text
    ? inv.quote_text.split(/\n+/).map((l) => l.trim()).filter(Boolean)
    : DEFAULT_QUOTE;
  // Tema "vary": 2 foto pertama dipakai di slide sebelum galeri; sisanya masuk galeri.
  const spread = !!meta?.vary && photos.length >= 2;
  const slidePhotos = spread ? photos.slice(0, 2) : [];
  const galleryPhotos = spread && photos.length - 2 >= 2 ? photos.slice(2) : photos;
  const hasOverlay = meta?.layout === "curtain" || meta?.layout === "envelope";
  const gated = !skipIntro && !hasOverlay;
  const luxury = meta?.layout === "luxury";
  const darkRed = theme === "minimalism-dark-red";
  const emeraldRoyal = theme === "emerald-royal";
  const floralRoyale = theme === "enchanted-floral-royale";
  const whiteClassic = theme === "white-classic";
  const blueSerenity = theme === "blue-serenity";
  const sageBotanical = theme === "sage-botanical";
  const enchantedAnime = theme === "enchanted-anime";
  const obsidianRoyale = theme === "obsidian-royale";
  const sakuraSerenity = theme === "sakura-serenity";
  const enchantedFairytale = theme === "enchanted-fairytale";
  const noorAlJannah = theme === "noor-al-jannah";
  const frenchChateau = theme === "french-chateau";
  const doubleHappiness = theme === "double-happiness";
  const enchantedForest = theme === "enchanted-forest";
  const masquerade = theme === "masquerade-noir";
  const distinct = ["pure-minimalist", "botanical-romance", "midnight-prestige", "javanese-heritage"].includes(theme);
  const evDate = new Date(inv.event_date);
  const evParts = {
    hari: new Intl.DateTimeFormat("id-ID", { weekday: "long", timeZone: "Asia/Jakarta" }).format(evDate),
    tgl: new Intl.DateTimeFormat("id-ID", { day: "numeric", timeZone: "Asia/Jakarta" }).format(evDate),
    bulan: new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(evDate),
    jam: new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" }).format(evDate).replace(".", ":"),
  };
  const navItems = [
    { id: "mempelai", label: "Mempelai" },
    { id: "acara", label: "Acara" },
    ...(photos.length ? [{ id: "galeri", label: "Galeri" }] : []),
    { id: "rsvp", label: "RSVP" },
  ];
  const guestName = typeof sp?.to === "string" ? sp.to.slice(0, 80) : "";
  const dateLabel = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(inv.event_date));

  return (
    <div className={wrapClass}>
      {meta?.layout === "curtain" && !skipIntro && (
        <>
          <noscript>
            <style>{".curtain{display:none!important}"}</style>
          </noscript>
          <Curtain groom={inv.groom_name} bride={inv.bride_name} guest={guestName} />
        </>
      )}
      {meta?.layout === "envelope" && !skipIntro && (
        <>
          <noscript>
            <style>{".env-ov{display:none!important}"}</style>
          </noscript>
          <Envelope groom={inv.groom_name} bride={inv.bride_name} guest={guestName} />
        </>
      )}
      {gated && <ScrollGate />}
      {luxury && <LuxNav items={navItems} startOpen={skipIntro} />}
      {meta?.fx?.mode && <Particles mode={meta.fx.mode} count={meta.fx.count} />}
      <Reveal />
      {inv.music_url && <MusicPlayer src={inv.music_url} />}

      {masquerade ? (
        <MasqueradeLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : enchantedForest ? (
        <EnchantedForestLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : doubleHappiness ? (
        <DoubleHappinessLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : frenchChateau ? (
        <FrenchChateauLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : noorAlJannah ? (
        <NoorAlJannahLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : enchantedFairytale ? (
        <EnchantedFairytaleLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : sakuraSerenity ? (
        <SakuraSerenityLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : obsidianRoyale ? (
        <ObsidianRoyaleLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : enchantedAnime ? (
        <EnchantedAnimeLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : sageBotanical ? (
        <SageBotanicalLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : blueSerenity ? (
        <BlueSerenityLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : whiteClassic ? (
        <WhiteClassicLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : floralRoyale ? (
        <FloralRoyaleLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : emeraldRoyal ? (
        <EmeraldRoyalLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : darkRed ? (
        <DarkRedLayout inv={inv} guestName={guestName} dateLabel={dateLabel} openingBlocks={openingBlocks} quoteLines={quoteLines} photos={photos} wishes={wishes} evParts={evParts} />
      ) : distinct ? (
        <DistinctLayout
          theme={theme}
          inv={inv}
          guestName={guestName}
          dateLabel={dateLabel}
          openingBlocks={openingBlocks}
          quoteLines={quoteLines}
          photos={photos}
          wishes={wishes}
          evParts={evParts}
        />
      ) : (
        <>
      <section className="cover">
        <div
          className="cover-bg"
          style={inv.cover_photo_url ? { backgroundImage: `url(${inv.cover_photo_url})` } : undefined}
        />
        <p className="kicker">The Wedding Of</p>
        <h1>
          <span className="nm g">{inv.groom_name}</span> <span className="amp">&amp;</span> <span className="nm b">{inv.bride_name}</span>
        </h1>
        <p className="date">{dateLabel} WIB</p>
        {guestName && (
          <div className="tamu">
            Kepada Yth.
            <strong>{guestName}</strong>
          </div>
        )}
        <OpenButton />
        <div className="scroll-cue" aria-hidden="true" />
      </section>

      <div id="isi" />

      {openingBlocks.length > 0 && (
        <section className="opening">
          {openingBlocks.map((b, i) =>
            b.type === "ar" ? (
              <p key={i} className="ar" dir="rtl" lang="ar">{b.text}</p>
            ) : (
              <p key={i} className={b.type}>{b.text}</p>
            )
          )}
        </section>
      )}

      {slidePhotos[0] && (
        <section className="photo-slide s1">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slidePhotos[0].photo_url} alt="Foto mempelai" loading="lazy" />
            <figcaption>Cerita Kami</figcaption>
          </figure>
        </section>
      )}

      <section className="quote">
        {quoteLines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </section>

      {(inv.groom_parents || inv.bride_parents || luxury) && (
        <section className="couple" id="mempelai">
          <h2>Mempelai</h2>
          <div className="person" data-i={(inv.groom_name || "").trim().charAt(0)}>
            <h3>{inv.groom_name}</h3>
            {inv.groom_parents && <p>Putra dari<br /><strong>{inv.groom_parents}</strong></p>}
          </div>
          <div className="couple-amp" aria-hidden="true">&amp;</div>
          <div className="person" data-i={(inv.bride_name || "").trim().charAt(0)}>
            <h3>{inv.bride_name}</h3>
            {inv.bride_parents && <p>Putri dari<br /><strong>{inv.bride_parents}</strong></p>}
          </div>
        </section>
      )}

      {slidePhotos[1] && (
        <section className="photo-slide s2">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slidePhotos[1].photo_url} alt="Foto mempelai" loading="lazy" />
            <figcaption>Bersama Selamanya</figcaption>
          </figure>
        </section>
      )}

      <section className="band">
        <h2>Menuju Hari Bahagia</h2>
        <Countdown target={inv.event_date} />
      </section>

      {luxury && (
        <section className="event" id="acara">
          <h2>Detail Acara</h2>
          <div className="event-card">
            <div><small>Hari</small><b>{evParts.hari}</b></div>
            <div className="mid"><b className="big">{evParts.tgl}</b><small>{evParts.bulan}</small></div>
            <div><small>Pukul</small><b>{evParts.jam}</b><small>WIB</small></div>
          </div>
          <p className="event-venue"><strong>{inv.venue_name}</strong></p>
        </section>
      )}

      {luxury && (
        <section className="timeline">
          <h2>Perjalanan Hari Bahagia</h2>
          <ol>
            <li><span>Undangan</span><p>{guestName ? `Untuk ${guestName}` : "Dengan penuh cinta kami mengundang Anda"}</p></li>
            <li><span>{evParts.tgl} {evParts.bulan}</span><p>{evParts.hari}, pukul {evParts.jam} WIB</p></li>
            <li><span>Bertempat di</span><p>{inv.venue_name}</p></li>
            <li><span>Selamanya</span><p>{inv.groom_name} &amp; {inv.bride_name}</p></li>
          </ol>
        </section>
      )}

      <section id={luxury ? undefined : "acara"}>
        <h2>Lokasi Acara</h2>
        <p><strong>{inv.venue_name}</strong><br />{inv.venue_address}</p>
        {inv.maps_embed_url && <iframe src={inv.maps_embed_url} loading="lazy" />}
        {inv.maps_url && (
          <p><a className="btn" href={inv.maps_url} target="_blank" rel="noreferrer">Buka Google Maps</a></p>
        )}
      </section>

      {photos.length > 0 && (
        <section className="band" id="galeri">
          <h2>Galeri</h2>
          <Gallery photos={galleryPhotos} />
        </section>
      )}

      <section id="rsvp">
        <h2>RSVP &amp; Ucapan</h2>
        <RsvpForm slug={inv.slug} defaultName={guestName} />
        <div className="wishes">
          {wishes.map((w) => (
            <div className="wish" key={w.id}>
              <strong>{w.guest_name}</strong>{" "}
              <small>
                {w.attendance === "hadir" ? "• Hadir" : w.attendance === "tidak_hadir" ? "• Tidak hadir" : "• Belum pasti"}
              </small>
              <p style={{ margin: "4px 0 0" }}>{w.message}</p>
            </div>
          ))}
        </div>
      </section>

      {luxury && (
        <footer className="lux-foot">
          <p className="lf-thanks">Terima kasih atas doa dan restu Anda</p>
          <p className="lf-names">{inv.groom_name} &amp; {inv.bride_name}</p>
        </footer>
      )}
        </>
      )}

      <PromoFooter />
    </div>
  );
}
