import { describe, it, expect } from "vitest";
import { kompansatorEksenelKuvveti } from "./kompansator-eksenel-kuvveti";

describe("Kompansatör eksenel kuvveti", () => {
  it("10 bar, Deff 200 mm, k = 500 N/mm, δ = 20 mm: 31,416 + 10 = 41,416 kN", () => {
    const r = kompansatorEksenelKuvveti.compute({ basinc_bar: 10, Deff_mm: 200, yayKatsayisi_Nmm: 500, genlesme_mm: 20 });
    expect(r.intermediates.basincItme_kN as number).toBeCloseTo(31.4159, 3);
    expect(r.intermediates.yayKuvveti_kN as number).toBeCloseTo(10, 9);
    expect(r.value.F_kN).toBeCloseTo(41.4159, 3);
  });
  it("δ = 0 → yalnız basınç itmesi; basınç iki katına çıkınca itme iki katı", () => {
    const a = kompansatorEksenelKuvveti.compute({ basinc_bar: 5, Deff_mm: 150, yayKatsayisi_Nmm: 300, genlesme_mm: 0 });
    const b = kompansatorEksenelKuvveti.compute({ basinc_bar: 10, Deff_mm: 150, yayKatsayisi_Nmm: 300, genlesme_mm: 0 });
    expect(a.value.F_kN).toBeCloseTo(a.intermediates.basincItme_kN as number, 9);
    expect(b.value.F_kN / a.value.F_kN).toBeCloseTo(2, 9);
  });
});
