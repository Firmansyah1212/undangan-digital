-- Jalankan SEKALI di Supabase > SQL Editor (untuk statistik di dashboard admin).

create or replace view public.invitation_stats as
select
  i.id as invitation_id,
  count(r.id) as rsvp_count,
  count(r.id) filter (where r.attendance = 'hadir') as hadir_count,
  count(r.id) filter (where r.attendance = 'tidak_hadir') as tidak_count,
  count(r.id) filter (where r.attendance = 'ragu') as ragu_count,
  coalesce(sum(r.guests_count) filter (where r.attendance = 'hadir'), 0) as hadir_guests
from public.invitations i
left join public.rsvps r on r.invitation_id = i.id
group by i.id;

-- Penting: view ini hanya boleh dibaca server (service role), bukan publik.
revoke all on public.invitation_stats from anon, authenticated;
