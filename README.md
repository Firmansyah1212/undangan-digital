# Undangan Digital (Next.js + Supabase + Vercel)

- **Landing page** jualan di `/` (edit isi di `lib/site.js`)
- **Undangan** di `/slug-klien?to=Nama Tamu`: countdown, peta, galeri, musik, RSVP + ucapan
- **Dashboard admin** di `/admin`: login, buat/edit undangan, upload sampul/musik/galeri,
  lihat RSVP, sembunyikan ucapan, unduh CSV, generator link tamu + tombol WhatsApp

## Setup

1. Supabase > **SQL Editor**, jalankan berurutan:
   - `supabase/schema.sql`
   - `supabase/admin_stats.sql` (statistik dashboard)
   - `supabase/add_theme.sql` (pilihan tema per undangan)
   - `supabase/add_plan.sql` (paket Normal/Premium per undangan)
   - `supabase/seed.sql` (opsional, undangan contoh `budi-sari`)
2. **Buat akun admin**: Supabase > Authentication > Users > *Add user* > *Create new user*.
   Isi email + password dan centang **Auto Confirm User**.
   Lalu matikan pendaftaran publik: Authentication > Sign In / Providers > matikan *Allow new users to sign up*.
3. Isi `.env.local` (salin dari `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_EMAILS` = email akun admin tadi (boleh lebih dari satu, pisahkan koma)
4. Edit `lib/site.js`: nama brand, nomor WhatsApp, paket harga, FAQ.
5. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
   Landing: http://localhost:3000 , Admin: http://localhost:3000/admin
6. Deploy: `git add . && git commit -m "dashboard" && git push`. Di Vercel tambahkan
   environment variable **`ADMIN_EMAILS`** (3 lainnya sudah ada), lalu Redeploy.

## Paket Normal dan Premium

Tema dibagi dua tingkat:
- **Hemat** (11 tema): sistem variabel `.themed` di `app/themes.css`.
- **Premium** (3 tema): Royal Velvet (tirai beludru + spotlight), Aurora Glass (latar aurora bergerak + panel kaca),
  Golden Botanical (kertas cat air + ranting bergoyang). CSS-nya terpisah di `app/premium.css`.

**Kunci Premium:** tema Premium hanya aktif bila kolom `plan` undangan = `premium`. Kolom itu hanya bisa diubah
dari dashboard admin (server memakai service role), jadi tamu atau klien tidak bisa mengaktifkannya sendiri.
Alurnya: klien membayar paket Premium, lalu kamu mengubah **Paket yang dipesan** menjadi Premium di form undangan
dan memilih tema Premium. Kalau paket diubah kembali ke Hemat, undangan otomatis tampil dengan tema Classic.
Pratinjau tema di katalog hanya bekerja pada undangan contoh. Jadikan undangan apa pun sebagai contoh lewat centang **"Jadikan undangan demo"** di form admin (jalankan `supabase/add_demo.sql` sekali). Tidak perlu edit kode saat mengganti demo.

Harga paket Premium di `lib/site.js` hanyalah contoh. Ubah sesuai harga yang kamu tentukan.

## Tema dan animasi

8 tema: Classic Coklat, Burgundy Vintage, Floral Blush, Emerald Gold, Midnight Stars,
Minimal Putih, Rustic Sage, Rose Gold Hearts. Tema dipilih per undangan di dashboard
(dropdown **Tema desain**) dan tampil di katalog `/desain`.

Animasi (otomatis mengikuti pengaturan "kurangi gerakan" di perangkat tamu):
muncul halus saat di-scroll, foto sampul zoom pelan, nama berkilau, ornamen berdenyut,
partikel (kelopak/daun jatuh, hati naik, bintang berkelip), dan tombol **Buka Undangan**
yang memutar musik.

**Galeri:** foto bisa diklik dan dibuka layar penuh (lightbox) di semua tema. Navigasi dengan
tombol panah, geser jari, atau keyboard (← → dan Esc).

Keluarga tema **Minimal** (Dark Red, Noir, Terracotta, plus Minimal Putih) memakai foto pertama
yang lebar di galeri.

**Menambah tema baru:** (1) tambah objek di `lib/themes.js`, (2) salin satu blok `.theme-<id>`
di `app/themes.css` lalu ubah warna, font, dan bentuk partikelnya. Tidak perlu mengubah kode lain.
Font tema dimuat dari Google Fonts lewat `app/layout.js`.

## Alur kerja per klien

1. `/admin` > **Undangan baru** > isi data > simpan.
2. Di halaman kelola: unggah foto sampul, musik, dan galeri.
3. Centang **Tayangkan**, simpan, lalu cek lewat tombol *Lihat undangan*.
4. Tab **Link tamu**: tempel daftar nama, kirim link personal lewat WhatsApp.
5. Tab **RSVP & ucapan**: pantau kehadiran, unduh CSV untuk klien.

## Keamanan

- RLS aktif. Publik hanya bisa membaca undangan yang `is_published`.
- Semua halaman dan aksi admin diperiksa di server (`requireAdmin`): harus login **dan** emailnya ada di `ADMIN_EMAILS`.
- Penulisan data memakai service role key di server. Jangan beri prefix `NEXT_PUBLIC_` pada key itu.
- Upload memakai signed URL sekali pakai, file langsung ke Supabase Storage (tidak terkena batas ukuran Vercel).

## Catatan

- Harga, fitur paket, dan jawaban FAQ di `lib/site.js` hanya contoh. Sesuaikan dengan kemampuanmu.
- Tier gratis Supabase akan *pause* kalau lama tidak aktif. Untuk klien berbayar, pertimbangkan plan berbayar.


## Tema Premium seri 2
Wax Envelope (amplop + segel lilin), Oriental Red, Baroque Frame, Pearl Arch. CSS di `app/premium2.css`, amplop pembuka di `app/[slug]/Envelope.js`. Semuanya terkunci untuk paket Premium seperti tema Premium lainnya.

## Tema Premium seri 3 (ilustrasi bergaya anime)
Riviera Blue, Sakura Dusk, Lantern Night, Golden Meadow. CSS di `app/premium3.css` (semua ilustrasi SVG buatan sendiri). Paket: satu paket untuk semua tema, harga tidak ditampilkan (isi paket di `lib/site.js`).

## Tema retro, efek teks, dan kunci scroll
- Tema retro-70s, retro-arcade, retro-vhs ada di `app/premium4.css`. Flag `vary: true` di `lib/themes.js` membuat teks muncul dengan efek berbeda per bagian, dan 2 foto pertama tampil sebagai slide sendiri (sisanya masuk galeri; bila sisa kurang dari 2, galeri memakai semua foto).
- Semua tema (kecuali yang punya tirai/amplop sendiri) mengunci scroll sampai tombol "Buka Undangan" ditekan (`app/[slug]/ScrollGate.js`). Pratinjau katalog (`?preview=1` di undangan demo) tidak dikunci.

## Tema Royal Luxury
Tema Premium `royal-luxury` (CSS di `app/premium5.css`). Hanya mengubah tampilan: bagian Mempelai (editorial), Detail Acara (kartu), Perjalanan Hari Bahagia (timeline, dari data tanggal/lokasi), kolase galeri, footer, dan navigasi bawah (`LuxNav.js`). Tidak ada perubahan database, API, atau RSVP. Semua section punya `id` (mempelai, acara, galeri, rsvp) untuk navigasi.
