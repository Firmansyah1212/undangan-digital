import Link from "next/link";
import { requireAdmin } from "@/lib/admin";

const fmt = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeZone: "Asia/Jakarta" });

export default async function AdminHome({ searchParams }) {
  const sp = await searchParams;
  const { db } = await requireAdmin();

  const [{ data: invs }, { data: stats, error: statsErr }] = await Promise.all([
    db
      .from("invitations")
      .select("*")
      .order("created_at", { ascending: false }),
    db.from("invitation_stats").select("*"),
  ]);

  const byId = new Map((stats ?? []).map((s) => [s.invitation_id, s]));
  const list = invs ?? [];
  const total = (key) => (stats ?? []).reduce((n, s) => n + Number(s[key] ?? 0), 0);

  return (
    <>
      <div className="ad-head">
        <div>
          <h1>Ringkasan</h1>
          <p className="ad-sub">Semua undangan dan konfirmasi kehadiran tamu.</p>
        </div>
        <Link href="/admin/invitations/new" className="ad-btn ad-btn-primary">+ Undangan baru</Link>
      </div>

      {sp?.deleted && <div className="ad-alert ad-alert-ok">Undangan sudah dihapus.</div>}
      {statsErr && (
        <div className="ad-alert ad-alert-warn">
          Statistik belum aktif. Jalankan file <b>supabase/admin_stats.sql</b> di Supabase SQL Editor, lalu muat ulang halaman ini.
        </div>
      )}

      <div className="ad-stats">
        <div className="ad-stat"><b>{list.length}</b><span>Total undangan</span></div>
        <div className="ad-stat"><b>{list.filter((i) => i.is_published).length}</b><span>Sudah tayang</span></div>
        <div className="ad-stat"><b>{total("rsvp_count")}</b><span>Total respons RSVP</span></div>
        <div className="ad-stat"><b>{total("hadir_guests")}</b><span>Tamu yang akan hadir</span></div>
      </div>

      <div className="ad-card">
        <h2>Daftar undangan</h2>
        {list.length === 0 ? (
          <div className="ad-empty">
            Belum ada undangan.
            <br />
            <Link href="/admin/invitations/new" className="ad-btn ad-btn-primary" style={{ marginTop: 12 }}>
              Buat undangan pertama
            </Link>
          </div>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Pasangan</th>
                  <th>Tanggal</th>
                  <th>Status</th>
                  <th>RSVP</th>
                  <th>Hadir</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {list.map((i) => {
                  const s = byId.get(i.id);
                  return (
                    <tr key={i.id}>
                      <td>
                        <b>{i.groom_name} &amp; {i.bride_name}</b>
                        <div className="ad-muted">/{i.slug}</div>
                      </td>
                      <td>{fmt.format(new Date(i.event_date))}</td>
                      <td>
                        <span className={`ad-badge ${i.is_published ? "ad-badge-on" : "ad-badge-off"}`}>
                          {i.is_published ? "Tayang" : "Draft"}
                        </span>
                        {i.plan === "premium" && <span className="ad-badge ad-badge-prem" style={{ marginLeft: 6 }}>★ Premium</span>}
                      </td>
                      <td>{Number(s?.rsvp_count ?? 0)}</td>
                      <td>{Number(s?.hadir_guests ?? 0)} orang</td>
                      <td>
                        <div className="ad-actions">
                          <Link className="ad-btn ad-btn-primary ad-btn-sm" href={`/admin/invitations/${i.id}`}>Kelola</Link>
                          {i.is_published && (
                            <Link className="ad-btn ad-btn-ghost ad-btn-sm" href={`/${i.slug}`} target="_blank">Lihat ↗</Link>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
