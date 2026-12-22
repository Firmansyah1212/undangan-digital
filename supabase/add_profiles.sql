-- Foto terpisah untuk mempelai pria & wanita + nama lengkap (dipakai tema Blue Serenity). Jalankan sekali di SQL Editor.
alter table invitations add column if not exists groom_photo_url text;
alter table invitations add column if not exists bride_photo_url text;
alter table invitations add column if not exists groom_full_name text;
alter table invitations add column if not exists bride_full_name text;
