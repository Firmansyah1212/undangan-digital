import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import Tabs from "@/app/admin/_components/Tabs";
import GuestLinks from "./GuestLinks";

export default async function GuestLinksPage({ params }) {
  const { id } = await params;
  const { db } = await requireAdmin();

  const { data: inv } = await db
    .from("invitations")
    .select("id, slug, groom_name, bride_name, is_published")
    .eq("id", id)
    .maybeSingle();
  if (!inv) notFound();

  return (
    <>
      <Link href="/admin" className="ad-muted">← Semua undangan</Link>
      <div className="ad-head" style={{ marginTop: 8 }}>
        <div>
          <h1>{inv.groom_name} &amp; {inv.bride_name}</h1>
          <span className="ad-muted">/{inv.slug}</span>
        </div>
      </div>

      <Tabs id={id} active="tamu" />

      {!inv.is_published && (
        <div className="ad-alert ad-alert-warn">
          Undangan ini masih draft. Tayangkan dulu di tab &quot;Detail &amp; media&quot; agar link tamu bisa dibuka.
        </div>
      )}

      <GuestLinks slug={inv.slug} couple={`${inv.groom_name} & ${inv.bride_name}`} />
    </>
  );
}
