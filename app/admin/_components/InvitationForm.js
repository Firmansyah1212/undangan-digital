import { THEMES } from "@/lib/themes";

// Waktu disimpan sebagai UTC; input datetime-local ditampilkan dalam WIB (UTC+7).
function toWibInput(iso) {
  if (!iso) return "";
  return new Date(new Date(iso).getTime() + 7 * 3600 * 1000).toISOString().slice(0, 16);
}

export default function InvitationForm({ action, inv, error, submitLabel = "Simpan" }) {
  const v = inv ?? {};
  const hemat = THEMES.filter((t) => t.tier === "hemat");
  const premium = THEMES.filter((t) => t.tier === "premium");

  return (
    <form action={action} className="ad-form">
      {error && <div className="ad-alert ad-alert-err" style={{ marginBottom: 0 }}>{error}</div>}

      <div className="ad-grid-2">
        <label>
          Nama mempelai pria
          <input className="ad-input" name="groom_name" defaultValue={v.groom_name ?? ""} required maxLength={80} />
        </label>
        <label>
          Nama mempelai wanita
          <input className="ad-input" name="bride_name" defaultValue={v.bride_name ?? ""} required maxLength={80} />
        </label>
      </div>

      <div className="ad-grid-2">
        <label>
          Alamat undangan (slug)
          <input
            className="ad-input"
            name="slug"
            defaultValue={v.slug ?? ""}
            required
            maxLength={60}
            placeholder="budi-sari"
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            title="Huruf kecil, angka, dan tanda minus"
          />
          <small>Link jadi: domainmu.com/<b>{v.slug || "budi-sari"}</b>. Mengubahnya akan mengubah link yang sudah dibagikan.</small>
        </label>
        <label>
          Tanggal &amp; jam acara (WIB)
          <input className="ad-input" type="datetime-local" name="event_date" defaultValue={toWibInput(v.event_date)} required />
        </label>
      </div>

      <div className="ad-grid-2">
        <label>
          Paket yang dipesan
          <select className="ad-input" name="plan" defaultValue={v.plan ?? "hemat"}>
            <option value="hemat">Normal (Rp 75.000)</option>
            <option value="premium">★ Premium</option>
          </select>
          <small>Pilih Premium hanya setelah klien membayar paket Premium.</small>
        </label>
        <label>
          Tema desain
          <select className="ad-input" name="theme" defaultValue={v.theme ?? "classic"}>
            <optgroup label="Normal">
              {hemat.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </optgroup>
            <optgroup label="★ Premium (wajib paket Premium)">
              {premium.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </optgroup>
          </select>
          <small>Tema Premium ditolak kalau paket bukan Premium.</small>
        </label>
      </div>

      <div className="ad-grid-2">
        <label>
          Nama tempat
          <input className="ad-input" name="venue_name" defaultValue={v.venue_name ?? ""} maxLength={120} />
        </label>
        <label>
          Alamat lengkap
          <input className="ad-input" name="venue_address" defaultValue={v.venue_address ?? ""} maxLength={300} />
        </label>
      </div>

      <label>
        Link Google Maps
        <input className="ad-input" name="maps_url" defaultValue={v.maps_url ?? ""} placeholder="https://maps.app.goo.gl/..." />
      </label>
      <label>
        Link embed peta (opsional)
        <input className="ad-input" name="maps_embed_url" defaultValue={v.maps_embed_url ?? ""} placeholder="https://www.google.com/maps/embed?pb=..." />
        <small>Google Maps &gt; Bagikan &gt; Sematkan peta &gt; salin isi <code>src=&quot;...&quot;</code> dari kode iframe.</small>
      </label>
      <div className="ad-grid-2">
        <label>
          Orang tua mempelai pria
          <input className="ad-input" name="groom_parents" defaultValue={v.groom_parents ?? ""} maxLength={160} placeholder="Bapak Ahmad & Ibu Siti" />
          <small>Tampil sebagai &quot;Putra dari ...&quot;. Kosongkan kedua kolom orang tua kalau tidak ingin menampilkan.</small>
        </label>
        <label>
          Orang tua mempelai wanita
          <input className="ad-input" name="bride_parents" defaultValue={v.bride_parents ?? ""} maxLength={160} placeholder="Bapak Hasan & Ibu Rina" />
          <small>Tampil sebagai &quot;Putri dari ...&quot;.</small>
        </label>
      </div>
      <label>
        Kutipan romantis (bahasa Inggris)
        <textarea className="ad-input" name="quote_text" rows={5} defaultValue={v.quote_text ?? ""} maxLength={900} placeholder="Kosongkan untuk memakai kutipan soulmate bawaan. Satu baris = satu paragraf." />
      </label>
      <fieldset className="ad-gift">
        <legend>Hadiah &amp; dress code (opsional, dipakai tema Enchanted Floral Royale)</legend>
        <input type="hidden" name="has_gift_cols" value={"gift_bank_name" in v ? "1" : "0"} />
        <div className="ad-grid-2">
          <label>Bank<input className="ad-input" name="gift_bank_name" defaultValue={v.gift_bank_name ?? ""} maxLength={80} placeholder="BCA" /></label>
          <label>Nomor rekening<input className="ad-input" name="gift_account_number" defaultValue={v.gift_account_number ?? ""} maxLength={40} placeholder="1234567890" /></label>
        </div>
        <div className="ad-grid-2">
          <label>Atas nama<input className="ad-input" name="gift_account_name" defaultValue={v.gift_account_name ?? ""} maxLength={80} /></label>
          <label>URL gambar QR<input className="ad-input" name="gift_qr_url" defaultValue={v.gift_qr_url ?? ""} maxLength={300} placeholder="https://..." /></label>
        </div>
        <label>Alamat pengiriman hadiah<input className="ad-input" name="gift_address" defaultValue={v.gift_address ?? ""} maxLength={300} /></label>
        <label>Dress code<input className="ad-input" name="dress_code" defaultValue={v.dress_code ?? ""} maxLength={200} placeholder="Dusty rose, burgundy, atau earth tone" /></label>
      </fieldset>
      <label>
        Kata pembuka
        <textarea className="ad-input" name="opening_text" rows={7} defaultValue={v.opening_text ?? ""} maxLength={1500} placeholder={"Tulis per baris:\nbaris 1 = ayat Arab\nbaris 2 = terjemahan\nbaris 3 = — Q.S. Ar-Rum: 21"} />
        <small>Satu baris = satu bagian. Baris huruf Arab otomatis tampil besar &amp; rapi di tengah; baris diawali &quot;—&quot; jadi sumber ayat.</small>
      </label>

      <label className="ad-check">
        <input type="checkbox" name="is_published" defaultChecked={!!v.is_published} />
        Tayangkan undangan (bisa dibuka tamu)
      </label>

      <label className="ad-check">
        <input type="checkbox" name="is_demo" defaultChecked={!!v.is_demo} />
        Jadikan undangan demo (dipakai di landing page &amp; katalog desain; hanya satu yang aktif)
      </label>

      <div>
        <button className="ad-btn ad-btn-primary">{submitLabel}</button>
      </div>
    </form>
  );
}
