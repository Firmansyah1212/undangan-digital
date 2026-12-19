import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { setRsvpVisible, deleteRsvp } from "@/app/admin/actions";
import Tabs from "@/app/admin/_components/Tabs";
import ConfirmButton from "@/app/admin/_components/ConfirmButton";

const LABEL = { hadir: "Hadir", tidak_hadir: "Tidak hadir", ragu: "Belum pasti" };
const fmt = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" });

export default async function RsvpPage({ params }) {
  const { id } = await params;
  const { db } = await requireAdmin();

  const { data: inv } = await db
    .from("invitations")
    .select("id, slug, groom_name, bride_name")
    .eq("id", id)
    .maybeSingle();
  if (!inv) notFound();

  const { data } = await db
    .from("rsvps")
    .select("id, guest_name, attendance, guests_count, message, is_visible, created_at")
    .eq("invitation_id", id)
    .order("created_at", { ascending: false })
    .limit(1000);
  const rows = data ?? [];

  const count = (a) => rows.filter((r) => r.attendance === a).length;
  const hadirPeople = rows.filter((r) => r.attendance === "hadir").reduce((n, r) => n + r.guests_count, 0);

  return (
    <>
      <Link href="/admin" className="ad-muted">← Semua undangan</Link>
      <div className="ad-head" style={{ marginTop: 8 }}>
        <div>
          <h1>{inv.groom_name} &amp; {inv.bride_name}</h1>
          <span className="ad-muted">/{inv.slug}</span>
        </div>
        <a className="ad-btn ad-btn-ghost" href={`/admin/invitations/${id}/rsvp/export`}>⬇ Unduh CSV (Excel)</a>
      </div>

      <Tabs id={id} active="rsvp" />

      <div className="ad-stats">
        <div className="ad-stat"><b>{hadirPeople}</b><span>Orang akan hadir</span></div>
        <div className="ad-stat"><b>{count("hadir")}</b><span>Konfirmasi hadir</span></div>
        <div className="ad-stat"><b>{count("tidak_hadir")}</b><span>Tidak hadir</span></div>
        <div className="ad-stat"><b>{count("ragu")}</b><span>Belum pasti</span></div>
      </div>

      <div className="ad-card">
        <h2>Daftar respons ({rows.length})</h2>
        {rows.length === 0 ? (
          <div className="ad-empty">Belum ada tamu yang mengirim RSVP.</div>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Kehadiran</th>
                  <th>Jumlah</th>
                  <th>Ucapan</th>
                  <th>Waktu</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className={r.is_visible ? "" : "hidden-row"}>
                    <td><b>{r.guest_name}</b></td>
                    <td><span className={`ad-badge ad-badge-${r.attendance}`}>{LABEL[r.attendance]}</span></td>
                    <td>{r.guests_count}</td>
                    <td style={{ maxWidth: 320 }}>{r.message || <span className="ad-muted">-</span>}</td>
                    <td className="ad-muted">{fmt.format(new Date(r.created_at))}</td>
                    <td>
                      <div className="ad-actions">
                        <form action={setRsvpVisible.bind(null, id, r.id, !r.is_visible)}>
                          <button className="ad-btn ad-btn-ghost ad-btn-sm">
                            {r.is_visible ? "Sembunyikan" : "Tampilkan"}
                          </button>
                        </form>
                        <form action={deleteRsvp.bind(null, id, r.id)}>
                          <ConfirmButton className="ad-btn ad-btn-danger ad-btn-sm" message={`Hapus respons dari ${r.guest_name}?`}>
                            Hapus
                          </ConfirmButton>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="ad-muted" style={{ marginTop: 12 }}>
          &quot;Sembunyikan&quot; menyembunyikan ucapan dari halaman undangan, tapi datanya tetap tersimpan.
        </p>
      </div>
    </>
  );
}
