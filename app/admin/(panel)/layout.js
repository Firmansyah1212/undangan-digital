import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { logout } from "@/app/admin/actions";
import { SITE } from "@/lib/site";

export default async function PanelLayout({ children }) {
  const { user } = await requireAdmin();
  return (
    <div className="ad-shell">
      <aside className="ad-side">
        <div className="ad-brand"><i>♥</i> {SITE.brand}</div>
        <nav className="ad-nav">
          <Link href="/admin">Ringkasan</Link>
          <Link href="/admin/invitations/new">Undangan baru</Link>
          <Link href="/" target="_blank">Lihat landing page ↗</Link>
        </nav>
        <form action={logout} className="ad-user">
          <div>{user.email}</div>
          <button className="ad-btn ad-btn-ghost ad-btn-sm">Keluar</button>
        </form>
      </aside>
      <main className="ad-main">{children}</main>
    </div>
  );
}
