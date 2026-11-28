import { describe, it, expect } from "vitest";
import { betonKarotDayanimDegerlendirmesi } from "./beton-karot-dayanim-degerlendirmesi";

const g = { numuneSayisi: 6, ortalamaDayanim_MPa: 30, enKucukDayanim_MPa: 26, standartSapma_MPa: 3, tasarimFck_MPa: 30 };

describe("Karot dayanım değerlendirmesi", () => {
  it("n=6: k=7 → min(23; 30) = 23 MPa < 25,5 → uygunsuz", () => {
    const r = betonKarotDayanimDegerlendirmesi.compute(g);
    expect(r.value.fckIs_MPa).toBeCloseTo(23, 9);
    expect(r.intermediates.gerekli_0_85_fck_MPa as number).toBeCloseTo(25.5, 9);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
  it("en küçük değer belirleyici olabilir; uygun durum", () => {
    const r = betonKarotDayanimDegerlendirmesi.compute({ ...g, ortalamaDayanim_MPa: 40, enKucukDayanim_MPa: 28 });
    expect(r.value.fckIs_MPa).toBeCloseTo(32, 9);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("n ≥ 15: k = 1,48·max(s;2); n kademeleri 5 ve 6", () => {
    expect(betonKarotDayanimDegerlendirmesi.compute({ ...g, numuneSayisi: 20, standartSapma_MPa: 1 }).intermediates.k_katsayisi as number).toBeCloseTo(2.96, 9);
    expect(betonKarotDayanimDegerlendirmesi.compute({ ...g, numuneSayisi: 20, standartSapma_MPa: 4 }).intermediates.k_katsayisi as number).toBeCloseTo(5.92, 9);
    expect(betonKarotDayanimDegerlendirmesi.compute({ ...g, numuneSayisi: 12 }).intermediates.k_katsayisi).toBe(5);
    expect(betonKarotDayanimDegerlendirmesi.compute({ ...g, numuneSayisi: 8 }).intermediates.k_katsayisi).toBe(6);
  });
});
