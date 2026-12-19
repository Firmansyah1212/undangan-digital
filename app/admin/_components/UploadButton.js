"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { getUploadUrl, saveAsset } from "@/app/admin/actions";

// Unggah file langsung dari browser ke Supabase Storage lewat signed URL,
// jadi tidak terkena batas ukuran request Vercel.
export default function UploadButton({ invitationId, kind, accept, multiple = false, maxMB = 10, label = "Pilih file" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function onChange(e) {
    const input = e.target;
    const files = Array.from(input.files || []);
    if (!files.length) return;
    setBusy(true);
    setMsg("");
    try {
      const sb = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        { auth: { persistSession: false } }
      );
      for (const file of files) {
        if (file.size > maxMB * 1024 * 1024) throw new Error(`${file.name} terlalu besar (maks ${maxMB} MB).`);
        const r = await getUploadUrl(invitationId, kind, file.name);
        if (r.error) throw new Error(r.error);
        const { error } = await sb.storage
          .from("invitations")
          .uploadToSignedUrl(r.path, r.token, file, { contentType: file.type || undefined });
        if (error) throw new Error(error.message);
        const s = await saveAsset(invitationId, kind, r.publicUrl);
        if (s?.error) throw new Error(s.error);
      }
      router.refresh();
    } catch (err) {
      setMsg(err.message || "Upload gagal.");
    } finally {
      setBusy(false);
      input.value = "";
    }
  }

  return (
    <div className="ad-upload">
      <label className="ad-btn ad-btn-ghost" style={{ cursor: busy ? "wait" : "pointer" }}>
        {busy ? "Mengunggah..." : label}
        <input type="file" accept={accept} multiple={multiple} onChange={onChange} disabled={busy} />
      </label>
      {msg && <span style={{ color: "#a32348", fontSize: ".85rem" }}>{msg}</span>}
    </div>
  );
}
