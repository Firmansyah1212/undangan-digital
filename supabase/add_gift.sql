-- Kolom opsional untuk bagian Hadiah & Dress Code (tema Enchanted Floral Royale). Jalankan sekali di SQL Editor.
alter table invitations add column if not exists gift_bank_name text;
alter table invitations add column if not exists gift_account_number text;
alter table invitations add column if not exists gift_account_name text;
alter table invitations add column if not exists gift_qr_url text;
alter table invitations add column if not exists gift_address text;
alter table invitations add column if not exists dress_code text;
