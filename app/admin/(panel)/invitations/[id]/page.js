import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import {
  updateInvitation,
  deleteInvitation,
  clearAsset,
  deleteGalleryPhoto,
} from "@/app/admin/actions";
import InvitationForm from "@/app/admin/_components/InvitationForm";
import Tabs from "@/app/admin/_components/Tabs";
import UploadButton from "@/app/admin/_components/UploadButton";
import ConfirmButton from "@/app/admin/_components/ConfirmButton";

export default async function EditInvitationPage({ params, searchParams }) {
  const { id } = await params;
  const sp = await searchParams;
  const { db } = await requireAdmin();

  const { data: inv } = await db.from("invitations").select("*").eq("id", id).maybeSingle();
  if (!inv) notFound();

  const { data: photos } = await db
    .from("gallery")
    .select("id, photo_url")
    .eq("invitation_id", id)
    .order("sort_order");

  return (
    <>
      <Link href="/admin" className="ad-muted">← Semua undangan</Link>
      <div className="ad-head" style={{ marginTop: 8 }}>
        <div>
          <h1>{inv.groom_name} &amp; {inv.bride_name}</h1>
          <span className={`ad-badge ${inv.is_published ? "ad-badge-on" : "ad-badge-off"}`}>
            {inv.is_published ? "Tayang" : "Draft"}
          </span>{" "}
          <span className="ad-muted">/{inv.slug}</span>
        </div>
        {inv.is_published ? (
          <Link href={`/${inv.slug}`} target="_blank" className="ad-btn ad-btn-ghost">Lihat undangan ↗</Link>
        ) : (
          <span className="ad-muted">Centang &quot;Tayangkan&quot; agar undangan bisa dibuka</span>
        )}
      </div>

      <Tabs id={id} active="detail" />

      {sp?.saved && <div className="ad-alert ad-alert-ok">Perubahan tersimpan.</div>}

      <div className="ad-card">
        <h2>Detail acara</h2>
        <InvitationForm
          action={updateInvitation.bind(null, id)}
          inv={inv}
          error={sp?.error}
          submitLabel="Simpan perubahan"
        />
      </div>

      <div className="ad-card">
        <h2>Foto mempelai</h2>
        <p className="ad-muted">Dipakai di cover dan profil tema Blue Serenity. Foto potret, maksimal 10 MB. Jalankan supabase/add_profiles.sql sekali bila muncul pesan kolom belum ada.</p>
        {[["groom", "pria", inv.groom_photo_url], ["bride", "wanita", inv.bride_photo_url]].map(([kind, label, url]) => (
          <div key={kind} style={{ marginBottom: 16 }}>
            <strong>Mempelai {label}</strong>
            {url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="ad-cover-preview" src={url} alt={`Foto mempelai ${label}`} />
            )}
            <div className="ad-row-gap">
              <UploadButton invitationId={id} kind={kind} accept="image/*" maxMB={10} label={url ? `Ganti foto ${label}` : `Unggah foto ${label}`} />
              {url && (
                <form action={clearAsset.bind(null, id, kind)}>
                  <ConfirmButton className="ad-btn ad-btn-danger" message={`Hapus foto mempelai ${label}?`}>Hapus</ConfirmButton>
                </form>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="ad-card">
        <h2>Foto sampul</h2>
        {inv.cover_photo_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="ad-cover-preview" src={inv.cover_photo_url} alt="Foto sampul" />
        )}
        <div className="ad-row-gap">
          <UploadButton
            invitationId={id}
            kind="cover"
            accept="image/*"
            maxMB={10}
            label={inv.cover_photo_url ? "Ganti foto sampul" : "Unggah foto sampul"}
          />
          {inv.cover_photo_url && (
            <form action={clearAsset.bind(null, id, "cover")}>
              <ConfirmButton className="ad-btn ad-btn-danger" message="Hapus foto sampul?">Hapus</ConfirmButton>
            </form>
          )}
        </div>
        <p className="ad-muted">Disarankan foto potret, maksimal 10 MB (JPG, PNG, WEBP).</p>
      </div>

      <div className="ad-card">
        <h2>Musik latar</h2>
        {inv.music_url && <audio controls src={inv.music_url} style={{ width: "100%", marginBottom: 12 }} />}
        <div className="ad-row-gap">
          <UploadButton
            invitationId={id}
            kind="music"
            accept="audio/*"
            maxMB={20}
            label={inv.music_url ? "Ganti musik" : "Unggah musik"}
          />
          {inv.music_url && (
            <form action={clearAsset.bind(null, id, "music")}>
              <ConfirmButton className="ad-btn ad-btn-danger" message="Hapus musik?">Hapus</ConfirmButton>
            </form>
          )}
        </div>
        <p className="ad-muted">Format MP3, M4A, OGG, atau WAV, maksimal 20 MB. Pastikan kamu berhak memakai lagunya.</p>
      </div>

      <div className="ad-card">
        <h2>Galeri foto ({photos?.length ?? 0})</h2>
        {photos?.length > 0 && (
          <div className="ad-thumbs">
            {photos.map((p) => (
              <div className="ad-thumb" key={p.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.photo_url} alt="Foto galeri" loading="lazy" />
                <form action={deleteGalleryPhoto.bind(null, id, p.id)}>
                  <ConfirmButton className="ad-btn ad-btn-danger ad-btn-sm" message="Hapus foto ini?">✕</ConfirmButton>
                </form>
              </div>
            ))}
          </div>
        )}
        <UploadButton invitationId={id} kind="gallery" accept="image/*" multiple maxMB={10} label="Tambah foto (bisa banyak)" />
      </div>

      <div className="ad-card">
        <h2>Zona berbahaya</h2>
        <p className="ad-muted">Menghapus undangan juga menghapus semua RSVP, galeri, dan file-nya. Tidak bisa dibatalkan.</p>
        <form action={deleteInvitation.bind(null, id)}>
          <ConfirmButton
            className="ad-btn ad-btn-danger"
            message={`Hapus undangan ${inv.groom_name} & ${inv.bride_name} beserta semua datanya?`}
          >
            Hapus undangan ini
          </ConfirmButton>
        </form>
      </div>
    </>
  );
}
