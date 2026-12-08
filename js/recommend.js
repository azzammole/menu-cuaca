// Logika rekomendasi menu berdasarkan cuaca.
// File ini murni (tanpa DOM / fetch) supaya bisa dites dengan `node --test`.

// Kondisi cuaca yang dikenali aplikasi.
export const KONDISI = {
  PANAS: "panas",       // cerah dan terik
  CERAH: "cerah",       // cerah, suhu sedang
  BERAWAN: "berawan",
  HUJAN: "hujan",
  BADAI: "badai",
  BERKABUT: "berkabut",
  DINGIN: "dingin",     // suhu rendah, apa pun kondisinya
};

// Info tampilan untuk tiap kondisi.
export const INFO_KONDISI = {
  panas:    { label: "Panas Terik", ikon: "☀️", pesan: "Siang lagi terik — waktunya yang dingin dan segar." },
  cerah:    { label: "Cerah",       ikon: "🌤️", pesan: "Cuaca cerah, pas untuk ngopi santai." },
  berawan:  { label: "Berawan",     ikon: "☁️", pesan: "Langit mendung tipis, cocok yang creamy dan nyaman." },
  hujan:    { label: "Hujan",       ikon: "🌧️", pesan: "Hujan turun — hangatkan badan dulu." },
  badai:    { label: "Badai Petir", ikon: "⛈️", pesan: "Lagi badai, mending duduk lama di kedai dengan yang hangat." },
  berkabut: { label: "Berkabut",    ikon: "🌫️", pesan: "Kabut tebal, saatnya yang hangat dan manis." },
  dingin:   { label: "Dingin",      ikon: "🥶", pesan: "Udara dingin, pilih yang hangat dan berempah." },
};

// Bobot tag per kondisi cuaca. Tag yang tidak disebut bernilai 0.
// Nilai negatif = kurang cocok untuk cuaca itu.
const BOBOT_TAG = {
  panas:    { dingin: 5, segar: 4, ringan: 2, asam: 2, dessert: 2, manis: 1, hangat: -5, berkuah: -3, gorengan: -1 },
  cerah:    { dingin: 3, segar: 3, favorit: 2, ringan: 2, creamy: 1, manis: 1, klasik: 1, hangat: -1 },
  berawan:  { creamy: 3, nyaman: 3, manis: 2, favorit: 2, klasik: 1, hangat: 1, kuat: 1 },
  hujan:    { hangat: 5, rempah: 3, nyaman: 3, berkuah: 3, gorengan: 3, kuat: 1, dingin: -5, segar: -1 },
  badai:    { hangat: 5, nyaman: 4, berkuah: 3, kuat: 2, rempah: 2, gorengan: 2, dingin: -5, segar: -2 },
  berkabut: { hangat: 4, manis: 3, creamy: 3, nyaman: 2, gorengan: 1, dingin: -4 },
  dingin:   { hangat: 5, rempah: 4, menyehatkan: 2, berkuah: 2, kuat: 2, nyaman: 1, dingin: -5, segar: -1 },
};

// Batas suhu (°C). Ini angka kira-kira untuk iklim tropis, silakan disesuaikan.
export const SUHU_PANAS = 31;
export const SUHU_DINGIN = 20;

/**
 * Ubah kode cuaca WMO (dipakai Open-Meteo) + suhu menjadi salah satu KONDISI.
 * Referensi kode WMO: dokumentasi Open-Meteo (https://open-meteo.com/en/docs).
 */
export function tentukanKondisi(kodeCuaca, suhu) {
  const kode = Number(kodeCuaca);

  // Kondisi ekstrem/basah diutamakan di atas suhu.
  if (kode >= 95) return KONDISI.BADAI;                                   // 95, 96, 99: badai petir
  if ((kode >= 51 && kode <= 67) || (kode >= 80 && kode <= 82)) return KONDISI.HUJAN; // gerimis, hujan, hujan lokal
  if ((kode >= 71 && kode <= 77) || kode === 85 || kode === 86) return KONDISI.DINGIN; // salju
  if (kode === 45 || kode === 48) return KONDISI.BERKABUT;

  // Kering: tentukan dari suhu lalu tutupan awan.
  if (typeof suhu === "number" && !Number.isNaN(suhu)) {
    if (suhu <= SUHU_DINGIN) return KONDISI.DINGIN;
    if (suhu >= SUHU_PANAS && kode <= 2) return KONDISI.PANAS;
  }
  if (kode === 0 || kode === 1) return KONDISI.CERAH;
  return KONDISI.BERAWAN; // 2, 3, dan kode lain yang tidak dikenal
}

/** Skor satu menu untuk kondisi tertentu. */
export function skorMenu(menu, kondisi) {
  const bobot = BOBOT_TAG[kondisi];
  if (!bobot) throw new Error(`Kondisi cuaca tidak dikenal: ${kondisi}`);
  return menu.tag.reduce((total, tag) => total + (bobot[tag] ?? 0), 0);
}

/**
 * Ambil `jumlah` rekomendasi (default 3) untuk kondisi cuaca.
 * Aturan:
 *   - urut berdasarkan skor tertinggi;
 *   - minimal 1 minuman dan, jika ada yang cocok, 1 makanan pendamping;
 *   - seri skor dipecah dengan `seed` supaya rekomendasi bisa bervariasi
 *     (mis. berganti setiap hari) tapi tetap deterministik untuk seed yang sama.
 */
export function rekomendasikan(daftarMenu, kondisi, { jumlah = 3, seed = 0 } = {}) {
  const berskor = daftarMenu
    .map((menu, i) => ({ menu, skor: skorMenu(menu, kondisi), acak: acakStabil(seed, i) }))
    .sort((a, b) => b.skor - a.skor || a.acak - b.acak);

  const minuman = berskor.filter((x) => x.menu.kategori !== "makanan");
  const makanan = berskor.filter((x) => x.menu.kategori === "makanan");

  const hasil = [];
  // 1 makanan terbaik (kalau skornya tidak negatif), sisanya minuman terbaik.
  const makananTerbaik = makanan[0] && makanan[0].skor >= 0 ? makanan[0] : null;
  const jatahMinuman = makananTerbaik ? jumlah - 1 : jumlah;
  hasil.push(...minuman.slice(0, jatahMinuman));
  if (makananTerbaik) hasil.push(makananTerbaik);

  // Kalau menu kurang (mis. daftar kecil), isi dari sisa yang ada.
  if (hasil.length < jumlah) {
    for (const x of berskor) {
      if (hasil.length >= jumlah) break;
      if (!hasil.includes(x)) hasil.push(x);
    }
  }

  return hasil.slice(0, jumlah).map(({ menu, skor }) => ({ ...menu, skor }));
}

// Angka semu-acak 0..1 yang stabil untuk (seed, index) yang sama.
function acakStabil(seed, index) {
  let x = (Number(seed) * 2654435761 + index * 40503 + 12345) >>> 0;
  x ^= x << 13; x >>>= 0;
  x ^= x >>> 17;
  x ^= x << 5;  x >>>= 0;
  return x / 4294967296;
}

/** Seed harian: rekomendasi dengan skor seri akan berganti tiap hari. */
export function seedHariIni(tanggal = new Date()) {
  return tanggal.getFullYear() * 10000 + (tanggal.getMonth() + 1) * 100 + tanggal.getDate();
}
