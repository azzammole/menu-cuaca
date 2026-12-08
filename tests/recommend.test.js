import { test } from "node:test";
import assert from "node:assert/strict";
import { MENU } from "../js/menu.js";
import { KONDISI, INFO_KONDISI, tentukanKondisi, rekomendasikan, seedHariIni } from "../js/recommend.js";

test("kode cuaca WMO dipetakan ke kondisi yang benar", () => {
  assert.equal(tentukanKondisi(0, 33), KONDISI.PANAS);
  assert.equal(tentukanKondisi(0, 27), KONDISI.CERAH);
  assert.equal(tentukanKondisi(3, 27), KONDISI.BERAWAN);
  assert.equal(tentukanKondisi(3, 33), KONDISI.BERAWAN); // mendung tebal tidak dianggap terik
  assert.equal(tentukanKondisi(61, 25), KONDISI.HUJAN);
  assert.equal(tentukanKondisi(81, 25), KONDISI.HUJAN);
  assert.equal(tentukanKondisi(95, 25), KONDISI.BADAI);
  assert.equal(tentukanKondisi(45, 22), KONDISI.BERKABUT);
  assert.equal(tentukanKondisi(1, 18), KONDISI.DINGIN);
  assert.equal(tentukanKondisi(73, 0), KONDISI.DINGIN);
});

test("setiap kondisi menghasilkan tepat 3 rekomendasi unik", () => {
  for (const kondisi of Object.keys(INFO_KONDISI)) {
    const hasil = rekomendasikan(MENU, kondisi, { seed: 1 });
    assert.equal(hasil.length, 3, kondisi);
    assert.equal(new Set(hasil.map((m) => m.id)).size, 3, kondisi);
    assert.ok(hasil.some((m) => m.kategori !== "makanan"), `${kondisi}: harus ada minuman`);
  }
});

test("saat hujan tidak merekomendasikan minuman dingin", () => {
  const hasil = rekomendasikan(MENU, KONDISI.HUJAN, { seed: 7 });
  assert.ok(hasil.every((m) => m.suhu !== "dingin"), JSON.stringify(hasil.map((m) => m.nama)));
});

test("saat panas tidak merekomendasikan minuman panas", () => {
  const hasil = rekomendasikan(MENU, KONDISI.PANAS, { seed: 7 });
  assert.ok(hasil.every((m) => m.suhu !== "panas"), JSON.stringify(hasil.map((m) => m.nama)));
});

test("seed yang sama memberi hasil yang sama", () => {
  const a = rekomendasikan(MENU, KONDISI.BERAWAN, { seed: 20261208 });
  const b = rekomendasikan(MENU, KONDISI.BERAWAN, { seed: 20261208 });
  assert.deepEqual(a, b);
});

test("seedHariIni berbentuk YYYYMMDD", () => {
  assert.equal(seedHariIni(new Date(2026, 11, 8)), 20261208);
});

test("data menu valid", () => {
  const ids = new Set();
  for (const m of MENU) {
    assert.ok(!ids.has(m.id), `id duplikat: ${m.id}`);
    ids.add(m.id);
    assert.ok(["kopi", "non-kopi", "makanan"].includes(m.kategori), m.id);
    assert.ok(["panas", "dingin", "-"].includes(m.suhu), m.id);
    assert.ok(Number.isInteger(m.harga) && m.harga > 0, m.id);
    assert.ok(Array.isArray(m.tag) && m.tag.length > 0, m.id);
  }
});
