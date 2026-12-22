"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin, isAdminEmail } from "@/lib/admin";
import { supabaseServer } from "@/lib/supabase-server";
import { THEMES } from "@/lib/themes";

function saveError(error, fallback) {
  if (error.code === "23505") return "Slug sudah dipakai, pilih yang lain.";
  if (/parents|quote_text/.test(String(error.message))) {
    return "Kolom orang tua/kutipan belum ada di database. Jalankan supabase/add_family.sql di Supabase SQL Editor.";
  }
  if (/groom_photo|bride_photo|_full_name/.test(String(error.message))) {
    return "Kolom foto/nama lengkap mempelai belum ada di database. Jalankan supabase/add_profiles.sql di Supabase SQL Editor.";
  }
  if (/gift_|dress_code/.test(String(error.message))) {
    return "Kolom hadiah/dress code belum ada di database. Jalankan supabase/add_gift.sql di Supabase SQL Editor.";
  }
  if (String(error.message).includes("is_demo")) {
    return "Kolom demo belum ada di database. Jalankan supabase/add_demo.sql di Supabase SQL Editor.";
  }
  if (String(error.message).includes("plan")) {
    return "Kolom paket belum ada di database. Jalankan supabase/add_plan.sql di Supabase SQL Editor.";
  }
  if (String(error.message).includes("theme")) {
    return "Kolom tema belum ada di database. Jalankan supabase/add_theme.sql di Supabase SQL Editor.";
  }
  return fallback;
}

const BUCKET = "invitations";
const RESERVED = ["admin", "api", "login", "desain", "_next", "static"];
const IMG_EXT = ["jpg", "jpeg", "png", "webp", "gif"];
const AUDIO_EXT = ["mp3", "m4a", "ogg", "wav"];
const KINDS = { cover: IMG_EXT, gallery: IMG_EXT, music: AUDIO_EXT, groom: IMG_EXT, bride: IMG_EXT };
// kolom invitations untuk tiap jenis file tunggal
const ASSET_COLUMN = { cover: "cover_photo_url", music: "music_url", groom: "groom_photo_url", bride: "bride_photo_url" };

/* ---------- helpers ---------- */

function str(fd, key, max = 500) {
  return String(fd.get(key) ?? "").trim().slice(0, max);
}
function isHttpsOrEmpty(u) {
  return u === "" || /^https:\/\//i.test(u);
}
function back(path, message) {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

function parseInvitation(fd) {
  const slug = str(fd, "slug", 60).toLowerCase();
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || RESERVED.includes(slug)) {
    return { error: "Alamat (slug) hanya boleh huruf kecil, angka, dan tanda minus. Contoh: budi-sari" };
  }
  const groom_name = str(fd, "groom_name", 80);
  const bride_name = str(fd, "bride_name", 80);
  if (!groom_name || !bride_name) return { error: "Nama kedua mempelai wajib diisi." };

  const dateStr = str(fd, "event_date", 16);
  const event_date = new Date(`${dateStr}:00+07:00`); // diinput sebagai WIB
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(dateStr) || isNaN(event_date.getTime())) {
    return { error: "Tanggal dan jam acara tidak valid." };
  }

  const maps_url = str(fd, "maps_url", 500);
  const maps_embed_url = str(fd, "maps_embed_url", 1000);
  if (!isHttpsOrEmpty(maps_url) || !isHttpsOrEmpty(maps_embed_url)) {
    return { error: "Link peta harus diawali https://" };
  }

  const theme = str(fd, "theme", 30);
  const themeMeta = THEMES.find((t) => t.id === theme);
  if (!themeMeta) return { error: "Tema tidak valid." };
  const plan = str(fd, "plan", 10) || "hemat";
  if (!["hemat", "premium"].includes(plan)) return { error: "Paket tidak valid." };

  return {
    values: {
      slug,
      theme,
      plan,
      groom_name,
      bride_name,
      event_date: event_date.toISOString(),
      venue_name: str(fd, "venue_name", 120) || null,
      venue_address: str(fd, "venue_address", 300) || null,
      maps_url: maps_url || null,
      maps_embed_url: maps_embed_url || null,
      opening_text: str(fd, "opening_text", 1500) || null,
      is_published: fd.get("is_published") === "on",
      is_demo: fd.get("is_demo") === "on",
      groom_parents: str(fd, "groom_parents", 160) || null,
      bride_parents: str(fd, "bride_parents", 160) || null,
      quote_text: str(fd, "quote_text", 900) || null,
      // Kolom opsional (supabase/add_gift.sql). Hanya dikirim bila kolomnya sudah ada atau kolom diisi,
      // supaya penyimpanan tidak error di database yang belum dimigrasi.
      ...Object.fromEntries(
        ["gift_bank_name", "gift_account_number", "gift_account_name", "gift_qr_url", "gift_address", "dress_code", "groom_full_name", "bride_full_name"]
          .map((k) => [k, str(fd, k, 300) || null])
          .filter(([, v]) => v !== null || fd.get("has_gift_cols") === "1")
      ),
    },
  };
}

async function removeByUrl(db, url) {
  if (!url) return;
  const marker = `/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  if (i === -1) return;
  try {
    await db.storage.from(BUCKET).remove([decodeURIComponent(url.slice(i + marker.length))]);
  } catch {
    /* abaikan, file yatim tidak berbahaya */
  }
}

/* ---------- auth ---------- */

export async function login(formData) {
  const email = str(formData, "email", 200);
  const password = String(formData.get("password") ?? "");
  const supabase = await supabaseServer();

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?error=1");

  if (!isAdminEmail(email)) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=2");
  }
  redirect("/admin");
}

export async function logout() {
  const supabase = await supabaseServer();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

/* ---------- undangan ---------- */

// Hanya satu undangan yang boleh jadi demo: matikan penanda di undangan lain.
async function setOnlyDemo(db, id) {
  await db.from("invitations").update({ is_demo: false }).neq("id", id).eq("is_demo", true);
  revalidatePath("/");
  revalidatePath("/desain");
}

export async function createInvitation(formData) {
  const { db } = await requireAdmin();
  const p = parseInvitation(formData);
  if (p.error) back("/admin/invitations/new", p.error);

  const { data, error } = await db.from("invitations").insert(p.values).select("id").single();
  if (error) back("/admin/invitations/new", saveError(error, "Gagal menyimpan undangan."));
  if (p.values.is_demo) await setOnlyDemo(db, data.id);
  redirect(`/admin/invitations/${data.id}?saved=1`);
}

export async function updateInvitation(id, formData) {
  const { db } = await requireAdmin();
  const path = `/admin/invitations/${id}`;
  const p = parseInvitation(formData);
  if (p.error) back(path, p.error);

  const { error } = await db.from("invitations").update(p.values).eq("id", id);
  if (error) back(path, saveError(error, "Gagal menyimpan perubahan."));
  if (p.values.is_demo) await setOnlyDemo(db, id);
  revalidatePath(`/${p.values.slug}`);
  revalidatePath("/");
  revalidatePath("/desain");
  redirect(`${path}?saved=1`);
}

export async function deleteInvitation(id) {
  const { db } = await requireAdmin();
  try {
    const { data: files } = await db.storage.from(BUCKET).list(id, { limit: 1000 });
    if (files?.length) await db.storage.from(BUCKET).remove(files.map((f) => `${id}/${f.name}`));
  } catch {
    /* lanjut hapus data */
  }
  await db.from("invitations").delete().eq("id", id);
  redirect("/admin?deleted=1");
}

/* ---------- upload (file diunggah langsung dari browser ke Supabase Storage) ---------- */

export async function getUploadUrl(invitationId, kind, filename) {
  const { db } = await requireAdmin();
  const allowed = KINDS[kind];
  if (!allowed) return { error: "Jenis file tidak valid." };

  const ext = String(filename).split(".").pop().toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5);
  if (!allowed.includes(ext)) return { error: `Format .${ext || "?"} tidak didukung. Pakai: ${allowed.join(", ")}` };

  const path = `${invitationId}/${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
  const { data, error } = await db.storage.from(BUCKET).createSignedUploadUrl(path);
  if (error) return { error: error.message };

  const { data: pub } = db.storage.from(BUCKET).getPublicUrl(path);
  return { path, token: data.token, publicUrl: pub.publicUrl };
}

export async function saveAsset(invitationId, kind, publicUrl) {
  const { db } = await requireAdmin();
  const prefix = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${invitationId}/`;
  if (!KINDS[kind] || !String(publicUrl).startsWith(prefix)) return { error: "URL file tidak valid." };

  if (kind === "gallery") {
    const { data: last } = await db
      .from("gallery")
      .select("sort_order")
      .eq("invitation_id", invitationId)
      .order("sort_order", { ascending: false })
      .limit(1);
    const next = (last?.[0]?.sort_order ?? -1) + 1;
    const { error } = await db
      .from("gallery")
      .insert({ invitation_id: invitationId, photo_url: publicUrl, sort_order: next });
    if (error) return { error: "Gagal menyimpan foto." };
  } else {
    const column = ASSET_COLUMN[kind];
    const { data: old } = await db.from("invitations").select(column).eq("id", invitationId).maybeSingle();
    const { error } = await db.from("invitations").update({ [column]: publicUrl }).eq("id", invitationId);
    if (error) return { error: "Gagal menyimpan file." };
    await removeByUrl(db, old?.[column]);
  }
  revalidatePath(`/admin/invitations/${invitationId}`);
  return { ok: true };
}

export async function clearAsset(invitationId, kind) {
  const { db } = await requireAdmin();
  if (!ASSET_COLUMN[kind]) return;
  const column = ASSET_COLUMN[kind];
  const { data: old } = await db.from("invitations").select(column).eq("id", invitationId).maybeSingle();
  await db.from("invitations").update({ [column]: null }).eq("id", invitationId);
  await removeByUrl(db, old?.[column]);
  revalidatePath(`/admin/invitations/${invitationId}`);
}

export async function deleteGalleryPhoto(invitationId, photoId) {
  const { db } = await requireAdmin();
  const { data: row } = await db
    .from("gallery")
    .select("photo_url")
    .eq("id", photoId)
    .eq("invitation_id", invitationId)
    .maybeSingle();
  await db.from("gallery").delete().eq("id", photoId).eq("invitation_id", invitationId);
  await removeByUrl(db, row?.photo_url);
  revalidatePath(`/admin/invitations/${invitationId}`);
}

/* ---------- RSVP ---------- */

export async function setRsvpVisible(invitationId, rsvpId, visible) {
  const { db } = await requireAdmin();
  await db.from("rsvps").update({ is_visible: visible }).eq("id", rsvpId).eq("invitation_id", invitationId);
  revalidatePath(`/admin/invitations/${invitationId}/rsvp`);
}

export async function deleteRsvp(invitationId, rsvpId) {
  const { db } = await requireAdmin();
  await db.from("rsvps").delete().eq("id", rsvpId).eq("invitation_id", invitationId);
  revalidatePath(`/admin/invitations/${invitationId}/rsvp`);
}
