# Undangan Digital (Next.js + Supabase + Vercel)

Fitur v1: nama tamu lewat link (`?to=`), countdown, lokasi + Google Maps, galeri,
musik latar, RSVP + ucapan (tersimpan di Supabase).

## Setup

1. Buat project di https://supabase.com
2. Buka **SQL Editor**, jalankan isi `supabase/schema.sql`, lalu (opsional, untuk contoh) `supabase/seed.sql`
3. Salin `.env.example` menjadi `.env.local`, isi dari Supabase > Project Settings > API:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (rahasia, jangan dibagikan)
4. Jalankan lokal:
   ```bash
   npm install
   npm run dev
   ```
   Buka http://localhost:3000/budi-sari?to=Pak%20Andi
5. Deploy: push ke GitHub, import di Vercel, isi 3 environment variable yang sama.

## Cara kerja jualan (model dikelola sendiri)

Untuk tiap klien baru, buat data lewat **Supabase Dashboard > Table Editor**:

1. Tabel `invitations`: tambah baris (slug unik, nama mempelai, tanggal, lokasi, dll).
   Centang `is_published` kalau sudah siap tayang.
2. Upload foto/musik ke **Storage > bucket `invitations`**, salin public URL ke
   `cover_photo_url`, `music_url`, dan tabel `gallery`.
3. Kirim link ke klien: `https://domainmu.com/slug-klien`.
   Link per tamu: `https://domainmu.com/slug-klien?to=Nama%20Tamu`.
4. Lihat siapa yang hadir di tabel `rsvps`. Ucapan yang tidak pantas bisa disembunyikan
   dengan `is_visible = false`.

## Langkah lanjutan (setelah ada klien pertama)

- Admin panel sendiri (login Supabase Auth) menggantikan Table Editor
- Generator link tamu massal (upload daftar nama, jadi link WhatsApp)
- Beberapa tema/template
- Pembayaran (Midtrans/Xendit) bila mau self-service
- Domain kustom per klien

## Catatan keamanan

- RLS aktif di semua tabel. Publik hanya bisa membaca undangan yang `is_published`.
- Penulisan RSVP hanya lewat `app/api/rsvp/route.js` (service role, ada honeypot dan batas 1 menit per nama).
- Jangan pernah memberi prefix `NEXT_PUBLIC_` pada `SUPABASE_SERVICE_ROLE_KEY`.
