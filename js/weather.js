// Ambil cuaca saat ini dari Open-Meteo (gratis, tanpa API key).
// Dokumentasi: https://open-meteo.com/en/docs

// Lokasi cadangan kalau izin lokasi ditolak. Ganti dengan koordinat kedai.
export const LOKASI_DEFAULT = { lat: -6.2, lon: 106.8167, nama: "Jakarta (default)" };

export function ambilLokasi(timeoutMs = 8000) {
  return new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve({ ...LOKASI_DEFAULT, sumber: "default" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude, nama: "Lokasi kamu", sumber: "gps" }),
      () => resolve({ ...LOKASI_DEFAULT, sumber: "default" }),
      { timeout: timeoutMs, maximumAge: 10 * 60 * 1000 }
    );
  });
}

export async function ambilCuaca({ lat, lon }) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", lat);
  url.searchParams.set("longitude", lon);
  url.searchParams.set("current", "temperature_2m,weather_code");
  url.searchParams.set("timezone", "auto");

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Gagal mengambil cuaca (HTTP ${res.status})`);
  const data = await res.json();
  const now = data.current;
  if (!now || typeof now.temperature_2m !== "number" || typeof now.weather_code !== "number") {
    throw new Error("Format data cuaca tidak dikenali");
  }
  return { suhu: now.temperature_2m, kode: now.weather_code };
}
