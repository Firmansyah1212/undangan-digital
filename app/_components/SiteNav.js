import Link from "next/link";
import { SITE, waLink } from "@/lib/site";

export default function SiteNav() {
  return (
    <header className="ld-nav">
      <Link href="/" className="ld-brand"><i>♥</i> {SITE.brand}</Link>
      <nav className="ld-links">
        <Link href="/#fitur">Fitur</Link>
        <Link href="/desain">Desain</Link>
        <Link href="/#cara">Cara pesan</Link>
        <Link href="/#harga">Harga</Link>
        <Link href="/#faq">FAQ</Link>
      </nav>
      <a className="ld-btn ld-btn-primary ld-btn-sm" href={waLink()} target="_blank" rel="noreferrer">
        Pesan via WhatsApp
      </a>
    </header>
  );
}
