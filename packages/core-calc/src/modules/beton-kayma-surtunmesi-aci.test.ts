import { describe, it, expect } from "vitest";
import { betonKaymaSurtunmesiAci } from "./beton-kayma-surtunmesi-aci";

const g = { fc_MPa: 30, fy_MPa: 420, avf_mm2: 1200, ac_mm2: 200000, arayuzTipi: "puruzlu" as const, vu_kN: 300 };

describe("Kayma sürtünmesi (ACI 318-19 §22.9)", () => {
  it("μ = 1,0: Vn = 504 kN, φVn = 378 kN, Avf,gerekli = 300000/(0,75·420) = 952,38 mm²", () => {
    const r = betonKaymaSurtunmesiAci.compute(g);
    expect(r.value.tasarimKapasitesi_kN).toBeCloseTo(378, 9);
    expect(r.intermediates.Avf_gerekli_mm2 as number).toBeCloseTo(952.381, 3);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("çok donatıda üst sınır belirler: (3,3 + 0,08·30)·100000 = 570 kN → φVn = 427,5 kN", () => {
    const r = betonKaymaSurtunmesiAci.compute({ ...g, avf_mm2: 5000, ac_mm2: 100000, vu_kN: 500 });
    expect(r.intermediates.Vn_ustSinir_kN as number).toBeCloseTo(570, 9);
    expect(r.intermediates.sinirBelirleyici).toBe("evet");
    expect(r.value.tasarimKapasitesi_kN).toBeCloseTo(427.5, 9);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
  it("monolitik μ = 1,4 pürüzlüye göre 1,4 kat kapasite", () => {
    const a = betonKaymaSurtunmesiAci.compute(g).value.tasarimKapasitesi_kN;
    const b = betonKaymaSurtunmesiAci.compute({ ...g, arayuzTipi: "monolitik" }).value.tasarimKapasitesi_kN;
    expect(b / a).toBeCloseTo(1.4, 9);
  });
});
