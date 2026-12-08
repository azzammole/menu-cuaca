# Kedai Kopi Senja — Menu Sesuai Cuaca

Aplikasi web satu file (`index.html`) yang menampilkan **3 rekomendasi menu** Kedai Kopi Senja berdasarkan cuaca saat ini, ditambah daftar menu lengkap dengan filter kategori.

> ⚠️ Semua menu dan harga adalah **data dummy**. Ganti dengan menu asli di bagian `DATA MENU` dalam `index.html`.

## Cara membuka

Cukup dobel-klik `index.html`, atau buka lewat browser. Tidak perlu instalasi apa pun.

## Cara kerja

1. Browser meminta izin lokasi. Jika ditolak, dipakai lokasi default Jakarta (`LOKASI_DEFAULT`).
2. Suhu dan kode cuaca diambil dari [Open-Meteo](https://open-meteo.com/) — gratis, tanpa API key.
3. Kode cuaca + suhu diubah menjadi salah satu kondisi: **Panas terik, Cerah, Berawan/Mendung, Hujan, Badai petir, Berkabut, Dingin/Sejuk**. Warna header ikut berubah.
4. Setiap menu punya `skor` 0–3 untuk tiap kondisi. Menu diurutkan dari skor tertinggi (seri → yang lebih murah dulu), lalu diambil **1 Kopi + 1 Non-Kopi + 1 Camilan**. Kalau kategorinya kurang dari 3, sisanya diisi dari skor tertinggi berikutnya.
5. Kalau deteksi otomatis gagal, pengunjung bisa memilih cuaca sendiri, atau menekan "Deteksi otomatis lagi".

## Menyesuaikan (semua di `index.html`)

| Yang diubah | Cari |
|---|---|
| Menu, harga, skor cuaca | `const MENU` |
| Teks/ikon tiap cuaca | `const CUACA` |
| Batas suhu dingin/panas (22 °C / 31 °C, angka perkiraan) | `SUHU_DINGIN`, `SUHU_PANAS` |
| Lokasi default | `LOKASI_DEFAULT` |
| Warna header per cuaca | `body[data-cuaca=...]` di bagian `<style>` |

Saat menambah menu, isi skor untuk **ketujuh** kondisi (`panas, cerah, berawan, hujan, badai, berkabut, dingin`) — test akan gagal kalau ada yang terlewat.

## Test

Logika cuaca dan rekomendasi (bagian antara `@logika-mulai` dan `@logika-selesai` di `index.html`) dites dengan Node.js 20+:

```bash
npm test
```

## Status

Belum di-deploy. Karena hanya satu file statis, nantinya bisa di-host di layanan hosting statis apa pun.
