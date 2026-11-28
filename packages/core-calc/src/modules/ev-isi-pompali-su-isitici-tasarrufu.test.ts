import { describe, it, expect } from "vitest";
import { evIsiPompaliSuIsiticiTasarrufu } from "./ev-isi-pompali-su-isitici-tasarrufu";

const g = { gunlukSuKullanimi_L: 150, sebekeSuSicakligi_C: 10, hedefSicaklik_C: 55, rezistansVerimi: 0.95, isiPompasiSCOP: 3, elektrikFiyati_TL_kWh: 3, ekYatirim_TL: 20000 };

describe("Isı pompalı su ısıtıcı tasarrufu", () => {
  it("150 L, 45 K: günlük 7,849 kWh; yıllık tasarruf = E(1/0,95 − 1/3)", () => {
    const r = evIsiPompaliSuIsiticiTasarrufu.compute(g);
    const fayda = (150 * 4.186 * 45 / 3600) * 365;
    expect(r.intermediates.yillik_faydali_isi_kWh as number).toBeCloseTo(fayda, 6);
    expect(r.value.yillikTasarruf_kWh).toBeCloseTo(fayda * (1 / 0.95 - 1 / 3), 6);
    expect(r.value.yillikTasarruf_kWh).toBeCloseTo(2060.7, 0);
  });
  it("geri ödeme = yatırım / yıllık ₺ tasarruf", () => {
    const r = evIsiPompaliSuIsiticiTasarrufu.compute(g);
    expect(r.intermediates.geri_odeme_yil as number).toBeCloseTo(20000 / ((r.value.yillikTasarruf_kWh) * 3), 8);
  });
  it("SCOP ≤ verim → tasarruf ≤ 0, uygunsuz", () => {
    const r = evIsiPompaliSuIsiticiTasarrufu.compute({ ...g, isiPompasiSCOP: 1, rezistansVerimi: 1 });
    expect(r.value.yillikTasarruf_kWh).toBeCloseTo(0, 8);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
  it("hedef ≤ şebeke sıcaklığı reddedilir", () => {
    expect(evIsiPompaliSuIsiticiTasarrufu.inputSchema.safeParse({ ...g, hedefSicaklik_C: 5 }).success).toBe(false);
  });
});
