import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { createInvitation } from "@/app/admin/actions";
import InvitationForm from "@/app/admin/_components/InvitationForm";

export default async function NewInvitationPage({ searchParams }) {
  await requireAdmin();
  const sp = await searchParams;
  return (
    <>
      <Link href="/admin" className="ad-muted">← Kembali</Link>
      <h1>Undangan baru</h1>
      <p className="ad-sub">Foto, musik, dan galeri bisa diunggah setelah undangan disimpan.</p>
      <div className="ad-card">
        <InvitationForm action={createInvitation} error={sp?.error} submitLabel="Simpan & lanjut" />
      </div>
    </>
  );
}
