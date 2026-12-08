// Data menu DUMMY untuk Kedai Kopi Senja.
// Semua nama, deskripsi, dan harga di sini contoh saja — ganti dengan menu asli kedai.
//
// Field:
//   id        : pengenal unik
//   nama      : nama menu
//   kategori  : "kopi" | "non-kopi" | "makanan"
//   suhu      : "panas" | "dingin" | "-" (untuk makanan, suhu sajian tidak dipakai)
//   harga     : rupiah
//   deskripsi : teks singkat
//   tag       : kata kunci yang dipakai mesin rekomendasi (lihat recommend.js)

export const MENU = [
  // ---------- KOPI PANAS ----------
  {
    id: "kopi-tubruk-senja",
    nama: "Kopi Tubruk Senja",
    kategori: "kopi",
    suhu: "panas",
    harga: 15000,
    deskripsi: "Kopi robusta tubruk dengan gula aren, pekat dan menghangatkan.",
    tag: ["hangat", "kuat", "klasik"],
  },
  {
    id: "cappuccino-jingga",
    nama: "Cappuccino Jingga",
    kategori: "kopi",
    suhu: "panas",
    harga: 25000,
    deskripsi: "Espresso, susu steamed, dan foam tebal bertabur kayu manis.",
    tag: ["hangat", "creamy", "nyaman"],
  },
  {
    id: "kopi-jahe-rempah",
    nama: "Kopi Jahe Rempah",
    kategori: "kopi",
    suhu: "panas",
    harga: 22000,
    deskripsi: "Kopi hitam diseduh bersama jahe bakar, serai, dan cengkeh.",
    tag: ["hangat", "rempah", "kuat"],
  },
  {
    id: "mocha-temaram",
    nama: "Mocha Temaram",
    kategori: "kopi",
    suhu: "panas",
    harga: 28000,
    deskripsi: "Perpaduan espresso dan cokelat hitam, manis dan lembut.",
    tag: ["hangat", "manis", "creamy", "nyaman"],
  },

  // ---------- KOPI DINGIN ----------
  {
    id: "es-kopi-susu-senja",
    nama: "Es Kopi Susu Senja",
    kategori: "kopi",
    suhu: "dingin",
    harga: 20000,
    deskripsi: "Signature kedai: espresso, susu segar, dan gula aren cair.",
    tag: ["dingin", "manis", "creamy", "favorit"],
  },
  {
    id: "cold-brew-lembayung",
    nama: "Cold Brew Lembayung",
    kategori: "kopi",
    suhu: "dingin",
    harga: 27000,
    deskripsi: "Diseduh dingin 18 jam, ringan dengan aroma buah.",
    tag: ["dingin", "segar", "ringan"],
  },
  {
    id: "kopi-tonik-cakrawala",
    nama: "Kopi Tonik Cakrawala",
    kategori: "kopi",
    suhu: "dingin",
    harga: 30000,
    deskripsi: "Espresso di atas air tonik dan irisan jeruk nipis.",
    tag: ["dingin", "segar", "asam"],
  },
  {
    id: "affogato-petang",
    nama: "Affogato Petang",
    kategori: "kopi",
    suhu: "dingin",
    harga: 28000,
    deskripsi: "Satu skop es krim vanila disiram espresso panas.",
    tag: ["dingin", "manis", "dessert"],
  },

  // ---------- NON-KOPI ----------
  {
    id: "wedang-jahe-gula-aren",
    nama: "Wedang Jahe Gula Aren",
    kategori: "non-kopi",
    suhu: "panas",
    harga: 15000,
    deskripsi: "Jahe merah rebus dengan gula aren, pas saat hujan.",
    tag: ["hangat", "rempah", "menyehatkan"],
  },
  {
    id: "cokelat-panas-kabut",
    nama: "Cokelat Panas Kabut",
    kategori: "non-kopi",
    suhu: "panas",
    harga: 24000,
    deskripsi: "Cokelat pekat dengan marshmallow panggang di atasnya.",
    tag: ["hangat", "manis", "creamy", "nyaman"],
  },
  {
    id: "teh-tarik-rempah",
    nama: "Teh Tarik Rempah",
    kategori: "non-kopi",
    suhu: "panas",
    harga: 18000,
    deskripsi: "Teh hitam, susu kental manis, kapulaga, dan kayu manis.",
    tag: ["hangat", "rempah", "creamy"],
  },
  {
    id: "es-teh-leci-senja",
    nama: "Es Teh Leci Senja",
    kategori: "non-kopi",
    suhu: "dingin",
    harga: 18000,
    deskripsi: "Teh melati dingin dengan buah leci dan selasih.",
    tag: ["dingin", "segar", "manis", "ringan"],
  },
  {
    id: "matcha-latte-dingin",
    nama: "Matcha Latte Dingin",
    kategori: "non-kopi",
    suhu: "dingin",
    harga: 26000,
    deskripsi: "Matcha dikocok dengan susu segar dan es batu.",
    tag: ["dingin", "creamy", "segar"],
  },
  {
    id: "es-jeruk-serai",
    nama: "Es Jeruk Serai",
    kategori: "non-kopi",
    suhu: "dingin",
    harga: 16000,
    deskripsi: "Perasan jeruk peras, serai, dan sedikit madu.",
    tag: ["dingin", "segar", "asam", "menyehatkan"],
  },

  // ---------- MAKANAN ----------
  {
    id: "pisang-goreng-keju",
    nama: "Pisang Goreng Keju",
    kategori: "makanan",
    suhu: "-",
    harga: 18000,
    deskripsi: "Pisang kepok goreng renyah dengan keju parut dan susu.",
    tag: ["hangat", "gorengan", "manis", "nyaman"],
  },
  {
    id: "indomie-rebus-telur",
    nama: "Mi Rebus Telur Senja",
    kategori: "makanan",
    suhu: "-",
    harga: 20000,
    deskripsi: "Mi kuah gurih dengan telur, sawi, dan cabai rawit.",
    tag: ["hangat", "berkuah", "gurih", "nyaman"],
  },
  {
    id: "roti-bakar-cokelat",
    nama: "Roti Bakar Cokelat Keju",
    kategori: "makanan",
    suhu: "-",
    harga: 19000,
    deskripsi: "Roti tebal panggang mentega, isi cokelat dan keju.",
    tag: ["hangat", "manis", "klasik"],
  },
  {
    id: "croissant-butter",
    nama: "Croissant Mentega",
    kategori: "makanan",
    suhu: "-",
    harga: 22000,
    deskripsi: "Croissant renyah berlapis, cocok menemani kopi.",
    tag: ["ringan", "klasik"],
  },
  {
    id: "salad-buah-yogurt",
    nama: "Salad Buah Yogurt",
    kategori: "makanan",
    suhu: "-",
    harga: 21000,
    deskripsi: "Potongan buah segar dengan yogurt dan madu.",
    tag: ["dingin", "segar", "ringan", "menyehatkan"],
  },
  {
    id: "es-krim-kelapa",
    nama: "Es Krim Kelapa Muda",
    kategori: "makanan",
    suhu: "-",
    harga: 17000,
    deskripsi: "Es krim kelapa dengan serutan kelapa muda dan gula aren.",
    tag: ["dingin", "manis", "dessert", "segar"],
  },
];
