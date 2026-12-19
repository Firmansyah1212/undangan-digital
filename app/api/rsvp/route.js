import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

const ATTENDANCE = ["hadir", "tidak_hadir", "ragu"];

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  }

  // Honeypot: bot biasanya mengisi field ini. Pura-pura sukses.
  if (body.website) return NextResponse.json({ ok: true });

  const slug = String(body.slug ?? "");
  const guest_name = String(body.guest_name ?? "").trim().slice(0, 80);
  const attendance = String(body.attendance ?? "");
  const guests_count = Math.min(10, Math.max(1, parseInt(body.guests_count, 10) || 1));
  const message = String(body.message ?? "").trim().slice(0, 500);

  if (!slug || !guest_name || !ATTENDANCE.includes(attendance)) {
    return NextResponse.json({ error: "Nama dan kehadiran wajib diisi." }, { status: 400 });
  }

  const db = supabaseAdmin();
  const { data: inv } = await db
    .from("invitations")
    .select("id")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (!inv) return NextResponse.json({ error: "Undangan tidak ditemukan." }, { status: 404 });

  // Batasi spam sederhana: nama yang sama tidak boleh kirim lagi dalam 1 menit.
  const since = new Date(Date.now() - 60_000).toISOString();
  const { count } = await db
    .from("rsvps")
    .select("id", { count: "exact", head: true })
    .eq("invitation_id", inv.id)
    .eq("guest_name", guest_name)
    .gte("created_at", since);
  if (count > 0) {
    return NextResponse.json({ error: "Tunggu sebentar sebelum mengirim lagi." }, { status: 429 });
  }

  const { error } = await db
    .from("rsvps")
    .insert({ invitation_id: inv.id, guest_name, attendance, guests_count, message: message || null });
  if (error) return NextResponse.json({ error: "Gagal menyimpan." }, { status: 500 });

  return NextResponse.json({ ok: true });
}
