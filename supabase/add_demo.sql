-- Penanda undangan contoh (demo) yang tampil di landing page & katalog.
-- Jalankan sekali di Supabase SQL Editor.
alter table invitations add column if not exists is_demo boolean not null default false;

-- Tandai undangan demo yang sekarang (dimas-putri kalau ada, kalau tidak budi-sari).
update invitations set is_demo = true
where slug = coalesce(
  (select slug from invitations where slug = 'dimas-putri'),
  (select slug from invitations where slug = 'budi-sari')
);
