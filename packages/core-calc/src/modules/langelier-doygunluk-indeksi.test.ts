import { describe, it, expect } from "vitest";
import { langelierDoygunlukIndeksi } from "./langelier-doygunluk-indeksi";

const g = { ph: 7.5, tds_mgL: 320, sicaklik_C: 25, kalsiyumSertligi_mgL: 150, alkalinite_mgL: 120 };

describe("Langelier indeksi", () => {
  it("pH 7,5, TDS 320, 25 °C, Ca 150, Alk 120 → pHs = 7,681, LSI = −0,181 (uygun)", () => {
    const r = langelierDoygunlukIndeksi.compute(g);
    expect(r.intermediates.pHs as number).toBeCloseTo(7.6807, 3);
    expect(r.value.lsi).toBeCloseTo(-0.1807, 3);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("pH = pHs → LSI = 0; yüksek pH güçlü kireçlenme", () => {
    const pHs = langelierDoygunlukIndeksi.compute(g).intermediates.pHs as number;
    expect(langelierDoygunlukIndeksi.compute({ ...g, ph: pHs }).value.lsi).toBeCloseTo(0, 9);
    expect(langelierDoygunlukIndeksi.compute({ ...g, ph: 9 }).verdict?.status).toBe("uygunsuz");
  });
  it("sıcaklık arttıkça pHs düşer (kireçlenme eğilimi artar)", () => {
    expect(langelierDoygunlukIndeksi.compute({ ...g, sicaklik_C: 60 }).value.lsi).toBeGreaterThan(langelierDoygunlukIndeksi.compute(g).value.lsi);
  });
});
