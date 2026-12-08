# Kedai Kopi Senja — Menu Sesuai Cuaca

Aplikasi web sederhana yang menampilkan **3 rekomendasi menu** Kedai Kopi Senja berdasarkan cuaca saat ini, ditambah daftar menu lengkap.

> ⚠️ Semua menu dan harga di aplikasi ini adalah **data dummy**. Ganti dengan menu asli di `js/menu.js`.

## Cara kerja

1. Aplikasi meminta izin lokasi dari browser. Jika ditolak, dipakai lokasi default (Jakarta — bisa diganti di `js/weather.js`).
2. Cuaca saat ini (suhu dan kode cuaca WMO) diambil dari [Open-Meteo](https://open-meteo.com/) — gratis dan tanpa API key.
3. Kode cuaca + suhu diubah menjadi salah satu kondisi: **Panas Terik, Cerah, Berawan, Hujan, Badai Petir, Berkabut, Dingin**.
4. Setiap menu punya `tag` (mis. `hangat`, `dingin`, `segar`, `rempah`). Tiap kondisi cuaca memberi bobot ke tag tertentu, lalu menu dengan skor tertinggi dipilih: **2 minuman + 1 makanan pendamping**.
5. Jika skor seri, urutannya diacak dengan seed harian, jadi rekomendasi bisa sedikit berganti tiap hari.
6. Kalau deteksi otomatis gagal, pengunjung bisa memilih cuaca secara manual.

## Struktur

```
index.html            Halaman utama
css/style.css         Tampilan (warna header berubah mengikuti cuaca)
js/menu.js            Data menu dummy  ← edit di sini
js/recommend.js       Logika cuaca → rekomendasi (tanpa DOM, bisa dites)
js/weather.js         Ambil lokasi & cuaca dari Open-Meteo
js/app.js             Menghubungkan semuanya ke halaman
tests/                Unit test (node:test)
```

## Menjalankan secara lokal

Karena memakai ES modules, file harus dibuka lewat server lokal (bukan dobel-klik `index.html`):

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Menjalankan test

Butuh Node.js 20 atau lebih baru:

```bash
npm test
```

## Menyesuaikan

- **Menu**: ubah `js/menu.js`. Gunakan tag yang sudah ada agar ikut dihitung (`hangat`, `dingin`, `segar`, `ringan`, `asam`, `manis`, `creamy`, `nyaman`, `kuat`, `rempah`, `klasik`, `favorit`, `dessert`, `menyehatkan`, `berkuah`, `gorengan`, `gurih`).
- **Bobot cuaca**: ubah `BOBOT_TAG` di `js/recommend.js`.
- **Batas suhu panas/dingin**: `SUHU_PANAS` (31 °C) dan `SUHU_DINGIN` (20 °C) di `js/recommend.js` — angka perkiraan, sesuaikan dengan lokasi kedai.
- **Lokasi default**: `LOKASI_DEFAULT` di `js/weather.js`.

## Status

Belum di-deploy. Aplikasi ini statis (HTML/CSS/JS saja), jadi nantinya bisa di-host di layanan hosting statis apa pun.
