// Menguji logika di index.html (bagian antara @logika-mulai dan @logika-selesai)
// tanpa browser: potongan skrip itu dijalankan di sandbox node:vm.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const mulai = html.indexOf("/* @logika-mulai");
const selesai = html.indexOf("/* @logika-selesai */");
assert.ok(mulai > 0 && selesai > mulai, "penanda @logika-mulai / @logika-selesai tidak ditemukan di index.html");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  html.slice(mulai, selesai) +
    "\nthis.hasil = { MENU, CUACA, kondisiDariCuaca, rekomendasi };",
  ctx
);
const { MENU, CUACA, kondisiDariCuaca, rekomendasi } = ctx.hasil;
const SUHU_DINGIN = new Set(["Es Kopi Kelapa", "Es Teh Lemon Senja", "Matcha Latte Dingin", "Es Campur Kedai"]);

test("kode cuaca WMO dipetakan ke kondisi yang benar", () => {
  assert.equal(kondisiDariCuaca(0, 33), "panas");
  assert.equal(kondisiDariCuaca(0, 27), "cerah");
  assert.equal(kondisiDariCuaca(3, 33), "berawan"); // mendung tebal tidak dianggap terik
  assert.equal(kondisiDariCuaca(2, 27), "berawan");
  assert.equal(kondisiDariCuaca(61, 25), "hujan");
  assert.equal(kondisiDariCuaca(81, 25), "hujan");
  assert.equal(kondisiDariCuaca(95, 25), "badai");
  assert.equal(kondisiDariCuaca(45, 24), "berkabut");
  assert.equal(kondisiDariCuaca(1, 18), "dingin");
  assert.equal(kondisiDariCuaca(73, 0), "dingin");
  assert.equal(kondisiDariCuaca(0, null), "cerah"); // suhu tidak tersedia
});

test("setiap kondisi menghasilkan 3 rekomendasi unik dari 3 kategori", () => {
  for (const kondisi of Object.keys(CUACA)) {
    const hasil = rekomendasi(kondisi);
    assert.equal(hasil.length, 3, kondisi);
    assert.equal(new Set(hasil.map(m => m.id)).size, 3, kondisi);
    assert.equal(new Set(hasil.map(m => m.kategori)).size, 3, kondisi);
  }
});

test("hujan/badai/dingin tidak merekomendasikan menu es; panas tidak merekomendasikan menu hangat", () => {
  for (const kondisi of ["hujan", "badai", "dingin", "berkabut"]) {
    const nama = rekomendasi(kondisi).map(m => m.nama);
    assert.ok(nama.every(n => !SUHU_DINGIN.has(n)), `${kondisi}: ${nama}`);
  }
  const panas = rekomendasi("panas").map(m => m.nama);
  assert.ok(panas.every(n => !["Kopi Tubruk Jahe", "Wedang Uwuh", "Cokelat Panas Lava", "Indomie Rebus Senja"].includes(n)), String(panas));
});

test("setiap menu punya skor 0–3 untuk semua kondisi cuaca", () => {
  const ids = new Set();
  for (const m of MENU) {
    assert.ok(!ids.has(m.id), `id duplikat: ${m.id}`);
    ids.add(m.id);
    assert.ok(Number.isInteger(m.harga) && m.harga > 0, m.nama);
    for (const kondisi of Object.keys(CUACA)) {
      const s = m.skor[kondisi];
      assert.ok(Number.isInteger(s) && s >= 0 && s <= 3, `${m.nama} / ${kondisi}: ${s}`);
    }
  }
});

test("rekomendasi tetap 3 walau satu kategori saja", () => {
  // simulasikan menu tanpa variasi kategori dengan memanggil ulang logika pada salinan data
  const ctx2 = {};
  vm.createContext(ctx2);
  vm.runInContext(
    html.slice(mulai, selesai).replace(/const MENU = \[[\s\S]*?\n\];/, () =>
      "const MENU = " + JSON.stringify(MENU.filter(m => m.kategori === "Kopi")) + ";") +
      "\nthis.r = rekomendasi('cerah');",
    ctx2
  );
  assert.equal(ctx2.r.length, 3);
});
