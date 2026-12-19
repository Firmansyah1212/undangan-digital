"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RsvpForm({ slug, defaultName = "" }) {
  const router = useRouter();
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const formEl = e.currentTarget; // simpan dulu, karena e.currentTarget jadi null setelah await
    const form = new FormData(formEl);
    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        guest_name: form.get("guest_name"),
        attendance: form.get("attendance"),
        guests_count: Number(form.get("guests_count")),
        message: form.get("message"),
        website: form.get("website"), // honeypot anti-bot
      }),
    });
    if (res.ok) {
      setStatus("done"); // form diganti pesan terima kasih, jadi tidak perlu reset
      router.refresh(); // muat ulang daftar ucapan
    } else {
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Gagal mengirim, coba lagi.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return <p>Terima kasih, konfirmasi dan ucapan Anda sudah terkirim. 🙏</p>;
  }

  return (
    <form onSubmit={onSubmit}>
      <input name="guest_name" placeholder="Nama" defaultValue={defaultName} required maxLength={80} />
      <select name="attendance" defaultValue="hadir">
        <option value="hadir">Hadir</option>
        <option value="tidak_hadir">Tidak hadir</option>
        <option value="ragu">Belum pasti</option>
      </select>
      <input name="guests_count" type="number" min={1} max={10} defaultValue={1} aria-label="Jumlah tamu" />
      <textarea name="message" rows={3} placeholder="Ucapan & doa" maxLength={500} />
      {/* honeypot: disembunyikan dari manusia */}
      <input name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Mengirim..." : "Kirim"}
      </button>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </form>
  );
}
