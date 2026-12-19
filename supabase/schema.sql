-- Jalankan di Supabase Dashboard > SQL Editor

create extension if not exists "pgcrypto";

-- 1) Undangan (satu baris = satu klien)
create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,                 -- contoh: budi-sari  -> /budi-sari
  groom_name text not null,
  bride_name text not null,
  event_date timestamptz not null,           -- waktu acara (untuk countdown)
  venue_name text,
  venue_address text,
  maps_url text,                             -- link Google Maps
  maps_embed_url text,                       -- URL iframe embed (opsional)
  music_url text,                            -- URL file mp3 (Supabase Storage)
  cover_photo_url text,
  opening_text text,                         -- kata pembuka
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2) Galeri foto
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  photo_url text not null,
  sort_order int not null default 0
);
create index if not exists gallery_invitation_idx on public.gallery(invitation_id, sort_order);

-- 3) RSVP + ucapan
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  guest_name text not null check (char_length(guest_name) between 1 and 80),
  attendance text not null check (attendance in ('hadir','tidak_hadir','ragu')),
  guests_count int not null default 1 check (guests_count between 1 and 10),
  message text check (char_length(message) <= 500),
  is_visible boolean not null default true,  -- bisa disembunyikan oleh admin
  created_at timestamptz not null default now()
);
create index if not exists rsvps_invitation_idx on public.rsvps(invitation_id, created_at desc);

-- ===== Row Level Security =====
alter table public.invitations enable row level security;
alter table public.gallery     enable row level security;
alter table public.rsvps       enable row level security;

-- Publik hanya boleh MEMBACA undangan yang sudah dipublikasikan
create policy "public read published invitations"
  on public.invitations for select
  using (is_published = true);

create policy "public read gallery of published invitations"
  on public.gallery for select
  using (exists (
    select 1 from public.invitations i
    where i.id = gallery.invitation_id and i.is_published = true
  ));

create policy "public read visible rsvps"
  on public.rsvps for select
  using (is_visible = true and exists (
    select 1 from public.invitations i
    where i.id = rsvps.invitation_id and i.is_published = true
  ));

-- INSERT RSVP tidak dibuka untuk publik. Dilakukan lewat API route
-- (app/api/rsvp) memakai service role key supaya bisa divalidasi / dibatasi.

-- ===== Storage =====
-- Buat bucket publik bernama "invitations" untuk foto dan musik.
insert into storage.buckets (id, name, public)
values ('invitations', 'invitations', true)
on conflict (id) do nothing;
