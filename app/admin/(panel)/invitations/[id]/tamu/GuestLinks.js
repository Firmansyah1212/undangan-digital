"use client";
import { useEffect, useMemo, useState } from "react";

const DEFAULT_TPL =
  "Kepada Yth. {nama},\n\nDengan penuh sukacita, kami mengundang Anda ke pernikahan {pasangan}.\n\nInfo lengkap dan konfirmasi kehadiran:\n{link}\n\nMerupakan kehormatan bagi kami jika Anda berkenan hadir. Terima kasih.";

export default function GuestLinks({ slug, couple }) {
  const [origin, setOrigin] = useState("");
  const [names, setNames] = useState("");
  const [tpl, setTpl] = useState(DEFAULT_TPL);
  const [copied, setCopied] = useState("");

  useEffect(() => setOrigin(window.location.origin), []);

  const rows = useMemo(
    () =>
      names
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 500)
        .map((name) => {
          const link = `${origin}/${slug}?to=${encodeURIComponent(name)}`;
          const text = tpl
            .replaceAll("{nama}", name)
            .replaceAll("{pasangan}", couple)
            .replaceAll("{link}", link);
          return { name, link, text };
        }),
    [names, tpl, origin, slug, couple]
  );

  async function copy(key, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      /* clipboard diblokir browser */
    }
  }

  return (
    <>
      <div className="ad-card ad-form">
        <h2 style={{ margin: 0 }}>Buat link per tamu</h2>
        <label>
          Daftar nama tamu (satu nama per baris)
          <textarea
            className="ad-input"
            rows={6}
            value={names}
            onChange={(e) => setNames(e.target.value)}
            placeholder={"Pak Andi & Keluarga\nIbu Rina\nMas Dimas"}
          />
        </label>
        <label>
          Template pesan
          <textarea className="ad-input" rows={7} value={tpl} onChange={(e) => setTpl(e.target.value)} />
          <small>Gunakan {"{nama}"}, {"{pasangan}"}, dan {"{link}"} sebagai pengganti otomatis.</small>
        </label>
      </div>

      {rows.length > 0 && (
        <div className="ad-card">
          <div className="ad-head">
            <h2>{rows.length} link siap kirim</h2>
            <button
              className="ad-btn ad-btn-ghost ad-btn-sm"
              onClick={() => copy("all", rows.map((r) => `${r.name}\t${r.link}`).join("\n"))}
            >
              {copied === "all" ? "Tersalin ✓" : "Salin semua (nama + link)"}
            </button>
          </div>
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr><th>Nama</th><th>Link</th><th></th></tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td><b>{r.name}</b></td>
                    <td className="ad-muted" style={{ wordBreak: "break-all", maxWidth: 360 }}>{r.link}</td>
                    <td>
                      <div className="ad-actions">
                        <button className="ad-btn ad-btn-ghost ad-btn-sm" onClick={() => copy(`l${i}`, r.link)}>
                          {copied === `l${i}` ? "Tersalin ✓" : "Salin link"}
                        </button>
                        <a
                          className="ad-btn ad-btn-primary ad-btn-sm"
                          href={`https://wa.me/?text=${encodeURIComponent(r.text)}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Kirim WhatsApp
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ad-muted" style={{ marginTop: 12 }}>
            Tombol WhatsApp membuka WhatsApp dengan pesan siap kirim. Kamu tinggal memilih kontak tamunya.
          </p>
        </div>
      )}
    </>
  );
}
