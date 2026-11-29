import { describe, it, expect } from "vitest";
import { celikKritikSicaklikYangin } from "./celik-kritik-sicaklik-yangin";

describe("Çelik kritik sıcaklık", () => {
  it("μ0 = 0,5 → θcr = 584,67 °C (EN 1993-1-2 Denk. 4.22)", () => {
    const r = celikKritikSicaklikYangin.compute({ yangindaTasarimEtkisi_kN: 500, yanginAnindaBaslangicDayanimi_kN: 1000, elemanSicakligi_C: 500 });
    expect(r.value.kritikSicaklik_C).toBeCloseTo(584.665, 2);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("eleman 580 °C → sınırda; 620 °C → uygunsuz", () => {
    const g = { yangindaTasarimEtkisi_kN: 500, yanginAnindaBaslangicDayanimi_kN: 1000 };
    expect(celikKritikSicaklikYangin.compute({ ...g, elemanSicakligi_C: 580 }).verdict?.status).toBe("sinirda");
    expect(celikKritikSicaklikYangin.compute({ ...g, elemanSicakligi_C: 620 }).verdict?.status).toBe("uygunsuz");
  });
  it("μ0 > 1 → null + uygunsuz; μ0 düştükçe θcr artar", () => {
    expect(celikKritikSicaklikYangin.compute({ yangindaTasarimEtkisi_kN: 1200, yanginAnindaBaslangicDayanimi_kN: 1000, elemanSicakligi_C: 500 }).value.kritikSicaklik_C).toBeNull();
    const a = celikKritikSicaklikYangin.compute({ yangindaTasarimEtkisi_kN: 300, yanginAnindaBaslangicDayanimi_kN: 1000, elemanSicakligi_C: 500 }).value.kritikSicaklik_C as number;
    expect(a).toBeGreaterThan(584.665);
  });
});
