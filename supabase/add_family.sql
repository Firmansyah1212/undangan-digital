-- Nama orang tua mempelai + kutipan (quote) romantis. Jalankan sekali di SQL Editor.
alter table invitations add column if not exists groom_parents text;
alter table invitations add column if not exists bride_parents text;
alter table invitations add column if not exists quote_text text;

-- Contoh isi untuk undangan demo (boleh dihapus/diubah dari admin).
update invitations set
  groom_parents = coalesce(groom_parents, 'Bapak Ahmad Santoso & Ibu Siti Aminah'),
  bride_parents = coalesce(bride_parents, 'Bapak Hasan Basri & Ibu Rina Wulandari')
where is_demo = true;

-- Contoh kata pembuka rapi (ayat Arab, terjemahan, sumber) untuk undangan demo.
-- Satu baris = satu bagian. Boleh diubah dari admin.
update invitations set opening_text =
'وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً ۗاِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ' || E'\n' ||
'Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang.' || E'\n' ||
'— Q.S. Ar-Rum: 21'
where is_demo = true;
