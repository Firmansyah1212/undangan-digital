import { SITE, waLink } from "@/lib/site";

// Footer promosi di akhir setiap undangan. Netral, tidak mengikuti tema.
export default function PromoFooter() {
  return (
    <footer className="promo-foot">
      <div className="promo-in">
        <p className="promo-k">Undangan ini dibuat oleh</p>
        <p className="promo-b">{SITE.brand}</p>
        <p className="promo-t">Ingin membuat undangan digital seperti ini untuk acaramu?</p>
        <div className="promo-btns">
          <a className="promo-btn main" href={SITE.landingUrl}>Kunjungi Kami</a>
          <a className="promo-btn" href={waLink()} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
