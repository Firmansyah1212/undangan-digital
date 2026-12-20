-- Jalankan SEKALI di Supabase > SQL Editor.
-- Menambah kolom paket per undangan. Tema Premium hanya bisa dipakai bila plan = 'premium'.
-- Nilai diubah dari dashboard admin setelah klien membayar paket Premium.

alter table public.invitations
  add column if not exists plan text not null default 'hemat';

alter table public.invitations
  drop constraint if exists invitations_plan_check;
alter table public.invitations
  add constraint invitations_plan_check check (plan in ('hemat', 'premium'));
