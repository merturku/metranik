import { describe, it, expect } from "vitest";
import { kaziDuseySevKritikYukseklik } from "./kazi-dusey-sev-kritik-yukseklik";

const g = { kohezyon_kPa: 25, icsurtunmeAcisi_derece: 0, birimHacimAgirlik_kN_m3: 18, guvenlikKatsayisi: 1.5, planlananKaziDerinligi_m: 3 };

describe("Dik kazı kritik yüksekliği", () => {
  it("φ = 0: Hc = 4c/γ = 5,556 m; Hg = 3,704; çekme çatlağı 2c/γ", () => {
    const r = kaziDuseySevKritikYukseklik.compute(g);
    expect(r.value.kritikYukseklik_m).toBeCloseTo(100 / 18, 10);
    expect(r.intermediates.guvenli_yukseklik_m as number).toBeCloseTo(100 / 18 / 1.5, 10);
    expect(r.intermediates.cekme_catlagi_derinligi_m as number).toBeCloseTo(50 / 18, 10);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("φ = 30°: tan60° çarpanı", () => {
    expect(kaziDuseySevKritikYukseklik.compute({ ...g, icsurtunmeAcisi_derece: 30 }).value.kritikYukseklik_m).toBeCloseTo((100 / 18) * Math.sqrt(3), 8);
  });
  it("derinlik aralıkları: sınırda ve uygunsuz; c = 0 → Hc = 0", () => {
    expect(kaziDuseySevKritikYukseklik.compute({ ...g, planlananKaziDerinligi_m: 4.5 }).verdict?.status).toBe("sinirda");
    expect(kaziDuseySevKritikYukseklik.compute({ ...g, planlananKaziDerinligi_m: 6 }).verdict?.status).toBe("uygunsuz");
    expect(kaziDuseySevKritikYukseklik.compute({ ...g, kohezyon_kPa: 0 }).value.kritikYukseklik_m).toBe(0);
  });
});
