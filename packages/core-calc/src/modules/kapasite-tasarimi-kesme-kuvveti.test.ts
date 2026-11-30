import { describe, it, expect } from "vitest";
import { kapasiteTasarimiKesmeKuvveti } from "./kapasite-tasarimi-kesme-kuvveti";

describe("Kapasite tasarımı kesme kuvveti", () => {
  it("Mri = Mrj = 150 kNm, ln = 5 m, Vdy = 60 kN, β = 1,4: 60 + 84 = 144 kN; ters yön −24", () => {
    const r = kapasiteTasarimiKesmeKuvveti.compute({ Mri_kNm: 150, Mrj_kNm: 150, ln_m: 5, Vdy_kN: 60, beta: 1.4 });
    expect(r.intermediates.momentKaynakliKesme_kN as number).toBeCloseTo(84, 9);
    expect(r.value.Ve_kN).toBeCloseTo(144, 9);
    expect(r.intermediates.Ve_ters_yon_kN as number).toBeCloseTo(-24, 9);
    expect(r.intermediates.isaretDegisimi).toBe("evet");
  });
  it("Vdy = 0 → Ve = β(Mri+Mrj)/ln ve iki yön simetrik", () => {
    const r = kapasiteTasarimiKesmeKuvveti.compute({ Mri_kNm: 100, Mrj_kNm: 200, ln_m: 6, Vdy_kN: 0, beta: 1 });
    expect(r.value.Ve_kN).toBeCloseTo(50, 9);
    expect(r.intermediates.Ve_bir_yon_kN as number).toBeCloseTo(-(r.intermediates.Ve_ters_yon_kN as number), 9);
  });
});
