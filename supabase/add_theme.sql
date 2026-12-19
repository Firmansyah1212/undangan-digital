-- Jalankan SEKALI di Supabase > SQL Editor (menambah pilihan tema per undangan).

alter table public.invitations
  add column if not exists theme text not null default 'classic';
