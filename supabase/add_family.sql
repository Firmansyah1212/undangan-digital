-- Nama orang tua mempelai + kutipan (quote) romantis. Jalankan sekali di SQL Editor.
alter table invitations add column if not exists groom_parents text;
alter table invitations add column if not exists bride_parents text;
alter table invitations add column if not exists quote_text text;

-- Contoh isi untuk undangan demo (boleh dihapus/diubah dari admin).
update invitations set
  groom_parents = coalesce(groom_parents, 'Bapak Ahmad Santoso & Ibu Siti Aminah'),
  bride_parents = coalesce(bride_parents, 'Bapak Hasan Basri & Ibu Rina Wulandari')
where is_demo = true;
