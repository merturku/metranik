import { describe, it, expect } from "vitest";
import { betonCekmeDayanimiDeney } from "./beton-cekme-dayanimi-deney";

describe("Beton çekme dayanımı deneyi", () => {
  it("yarma: Ø150×300, 150 kN → 2F/(πLd) = 2,122 MPa; fctm ≈ 1,910", () => {
    const r = betonCekmeDayanimiDeney.compute({ deneyTipi: "yarma", kirilmaYuku_kN: 150, olcu1_mm: 300, olcu2_mm: 150, aciklik_mm: 0 });
    expect(r.value.cekmeDayanimi_MPa).toBeCloseTo(2.1221, 4);
    expect(r.intermediates.fctm_yaklasik_MPa as number).toBeCloseTo(1.9099, 4);
  });
  it("3 noktalı eğilme 150×150, l = 450, 20 kN → 4,0 MPa; 4 noktalı → 2,6667", () => {
    const g = { kirilmaYuku_kN: 20, olcu1_mm: 150, olcu2_mm: 150, aciklik_mm: 450 };
    expect(betonCekmeDayanimiDeney.compute({ ...g, deneyTipi: "egilme3" }).value.cekmeDayanimi_MPa).toBeCloseTo(4, 9);
    const r4 = betonCekmeDayanimiDeney.compute({ ...g, deneyTipi: "egilme4" });
    expect(r4.value.cekmeDayanimi_MPa).toBeCloseTo(8 / 3, 9);
    expect(r4.intermediates.fctm_h_duzeltmeli_MPa as number).toBeCloseTo(8 / 3 / 1.45, 9);
  });
});
