import { requireAdmin } from "@/lib/admin";

const LABEL = { hadir: "Hadir", tidak_hadir: "Tidak hadir", ragu: "Belum pasti" };

// Cegah "CSV injection": sel yang diawali = + - @ dianggap rumus oleh Excel.
function cell(value) {
  let s = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replaceAll('"', '""')}"`;
}

export async function GET(_req, { params }) {
  const { id } = await params;
  const { db } = await requireAdmin();

  const { data: inv } = await db.from("invitations").select("slug").eq("id", id).maybeSingle();
  if (!inv) return new Response("Tidak ditemukan", { status: 404 });

  const { data } = await db
    .from("rsvps")
    .select("guest_name, attendance, guests_count, message, is_visible, created_at")
    .eq("invitation_id", id)
    .order("created_at", { ascending: true })
    .limit(10000);

  const header = ["Nama", "Kehadiran", "Jumlah tamu", "Ucapan", "Tampil di undangan", "Waktu (WIB)"];
  const lines = [header.map(cell).join(",")];
  for (const r of data ?? []) {
    lines.push(
      [
        r.guest_name,
        LABEL[r.attendance] ?? r.attendance,
        r.guests_count,
        r.message ?? "",
        r.is_visible ? "Ya" : "Tidak",
        new Date(r.created_at).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }),
      ]
        .map(cell)
        .join(",")
    );
  }

  return new Response("\uFEFF" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="rsvp-${inv.slug}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
