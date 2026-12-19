-- Data contoh untuk mencoba. Ganti URL foto/musik dengan file kamu sendiri.
with inv as (
  insert into public.invitations
    (slug, groom_name, bride_name, event_date, venue_name, venue_address,
     maps_url, maps_embed_url, music_url, cover_photo_url, opening_text, is_published)
  values
    ('budi-sari', 'Budi', 'Sari', '2027-03-20 10:00:00+07',
     'Gedung Serbaguna Melati', 'Jl. Melati No. 10, Jakarta',
     'https://maps.google.com/?q=Monas+Jakarta', null, null,
     'https://picsum.photos/seed/cover/900/1200',
     'Dengan memohon rahmat Tuhan Yang Maha Esa, kami mengundang Anda untuk hadir di hari bahagia kami.',
     true)
  returning id
)
insert into public.gallery (invitation_id, photo_url, sort_order)
select id, 'https://picsum.photos/seed/g' || n || '/600/800', n from inv, generate_series(1,4) n;
