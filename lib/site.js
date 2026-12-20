// ====== GANTI SEMUA ISI DI BAWAH INI SESUAI BISNISMU ======
// Harga, fitur paket, dan jawaban FAQ di bawah hanyalah CONTOH.
// Sesuaikan dengan apa yang benar-benar bisa kamu berikan.

// Kutipan bahasa Inggris bergaya novel (karya asli). Dipakai bila kolom "Kutipan" di admin kosong.
export const DEFAULT_QUOTE = [
  "Some souls do not meet for the first time; they simply remember each other.",
  "Long before we had names for one another, there was a quiet certainty, like a lantern left burning in a window for someone still on the road.",
  "And when at last I found you, I understood that every wrong turn had only ever been the long way home.",
  "You are my soulmate, my favourite chapter, and the story I want to keep writing for the rest of my life.",
];

export const SITE = {
  brand: "Undangan Digital",
  whatsapp: "6281234567890", // format internasional tanpa + dan tanpa 0 di depan
  waText: "Halo, saya tertarik membuat undangan digital.",
  demoSlug: "budi-sari", // cadangan saja; yang dipakai = undangan bercentang "demo" di admin

  packages: [
    {
      name: "Normal",
      tier: "hemat",
      price: "Rp 75.000",
      note: "Rapi, cepat, dan terjangkau",
      features: [
        "Pilih dari tema Normal",
        "Nama tamu di link",
        "RSVP & ucapan",
        "Galeri foto layar penuh",
        "Musik latar, countdown & peta lokasi",
        "Revisi 2x",
      ],
    },
    {
      name: "Premium",
      tier: "premium",
      price: "Rp 200.000",
      note: "Tema eksklusif dengan animasi sinematik",
      premium: true,
      features: [
        "Semua fitur Normal",
        "Tema Premium (amplop, ilustrasi anime, bingkai emas, dan lainnya)",
        "Efek dan animasi khusus",
        "Link tamu massal siap kirim WhatsApp",
        "Prioritas pengerjaan",
        "Revisi 5x",
      ],
    },
  ],

  faqs: [
    {
      q: "Berapa lama pengerjaannya?",
      a: "Biasanya 1 sampai 2 hari kerja setelah data dan foto lengkap kami terima.",
    },
    {
      q: "Bagaimana cara membagikan undangannya?",
      a: "Kamu mendapat satu link. Kami juga bisa membuatkan link khusus per tamu dengan nama mereka, tinggal kirim lewat WhatsApp.",
    },
    {
      q: "Bisa revisi setelah jadi?",
      a: "Bisa, sesuai jumlah revisi pada paket yang kamu pilih.",
    },
    {
      q: "Sampai kapan link undangan aktif?",
      a: "Link aktif sampai beberapa bulan setelah acara. Hubungi kami kalau butuh lebih lama.",
    },
  ],
};

export const PREMIUM_PACKAGE = SITE.packages.find((p) => p.tier === "premium");

export function waLink(text) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text ?? SITE.waText)}`;
}
