import { MENU } from "./menu.js";
import { INFO_KONDISI, tentukanKondisi, rekomendasikan, seedHariIni } from "./recommend.js";
import { ambilLokasi, ambilCuaca } from "./weather.js";

const el = {
  status: document.getElementById("status-cuaca"),
  ikon: document.getElementById("ikon-cuaca"),
  label: document.getElementById("label-cuaca"),
  detail: document.getElementById("detail-cuaca"),
  pesan: document.getElementById("pesan-cuaca"),
  rekomendasi: document.getElementById("daftar-rekomendasi"),
  pilihan: document.getElementById("pilihan-cuaca"),
  menuLengkap: document.getElementById("menu-lengkap"),
  tombolOtomatis: document.getElementById("tombol-otomatis"),
};

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const LABEL_KATEGORI = { kopi: "Kopi", "non-kopi": "Non-Kopi", makanan: "Makanan" };
const IKON_KATEGORI = { kopi: "☕", "non-kopi": "🍵", makanan: "🍽️" };

function kartuMenu(menu, peringkat) {
  const li = document.createElement("li");
  li.className = "kartu";
  const suhu = menu.suhu === "-" ? "" : `<span class="badge badge-${menu.suhu}">${menu.suhu === "panas" ? "Panas" : "Dingin"}</span>`;
  li.innerHTML = `
    <div class="kartu-peringkat">#${peringkat}</div>
    <div class="kartu-ikon" aria-hidden="true">${IKON_KATEGORI[menu.kategori]}</div>
    <h3>${menu.nama}</h3>
    <p class="kartu-deskripsi">${menu.deskripsi}</p>
    <div class="kartu-meta">
      <span class="badge">${LABEL_KATEGORI[menu.kategori]}</span>
      ${suhu}
      <span class="harga">${rupiah.format(menu.harga)}</span>
    </div>`;
  return li;
}

function tampilkanRekomendasi(kondisi, info = {}) {
  const meta = INFO_KONDISI[kondisi];
  el.ikon.textContent = meta.ikon;
  el.label.textContent = meta.label;
  el.pesan.textContent = meta.pesan;
  el.detail.textContent = info.detail ?? "Dipilih manual";
  document.body.dataset.cuaca = kondisi;

  for (const btn of el.pilihan.querySelectorAll("button")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.kondisi === kondisi));
  }

  const hasil = rekomendasikan(MENU, kondisi, { jumlah: 3, seed: seedHariIni() });
  el.rekomendasi.replaceChildren(...hasil.map((m, i) => kartuMenu(m, i + 1)));
}

function tampilkanMenuLengkap() {
  const fragmen = document.createDocumentFragment();
  for (const kategori of ["kopi", "non-kopi", "makanan"]) {
    const bagian = document.createElement("section");
    bagian.className = "kategori";
    bagian.innerHTML = `<h3>${IKON_KATEGORI[kategori]} ${LABEL_KATEGORI[kategori]}</h3>`;
    const ul = document.createElement("ul");
    for (const m of MENU.filter((x) => x.kategori === kategori)) {
      const li = document.createElement("li");
      const suhu = m.suhu === "-" ? "" : ` <small>(${m.suhu})</small>`;
      li.innerHTML = `<span>${m.nama}${suhu}</span><span class="harga">${rupiah.format(m.harga)}</span>`;
      ul.appendChild(li);
    }
    bagian.appendChild(ul);
    fragmen.appendChild(bagian);
  }
  el.menuLengkap.replaceChildren(fragmen);
}

function buatTombolPilihan() {
  for (const [kondisi, meta] of Object.entries(INFO_KONDISI)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.kondisi = kondisi;
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = `${meta.ikon} ${meta.label}`;
    btn.addEventListener("click", () => {
      el.status.hidden = true;
      tampilkanRekomendasi(kondisi);
    });
    el.pilihan.appendChild(btn);
  }
}

async function deteksiOtomatis() {
  el.status.textContent = "Mendeteksi cuaca di sekitarmu…";
  el.status.hidden = false;
  try {
    const lokasi = await ambilLokasi();
    const { suhu, kode } = await ambilCuaca(lokasi);
    const kondisi = tentukanKondisi(kode, suhu);
    tampilkanRekomendasi(kondisi, { detail: `${Math.round(suhu)}°C · ${lokasi.nama}` });
    el.status.hidden = true;
  } catch (err) {
    console.error(err);
    el.status.textContent = "Cuaca tidak bisa dideteksi otomatis. Silakan pilih cuaca secara manual di bawah.";
    tampilkanRekomendasi("cerah", { detail: "Perkiraan default" });
  }
}

buatTombolPilihan();
tampilkanMenuLengkap();
el.tombolOtomatis.addEventListener("click", deteksiOtomatis);
deteksiOtomatis();
