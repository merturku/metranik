import { describe, it, expect } from "vitest";
import { pvStringSigortaSecimi } from "./pv-string-sigorta-secimi";

describe("PV string sigortası", () => {
  it("Isc 10,5 A, 4 string, Irm 20 A: Irev 31,5 > 20 → koruma gerekli, 1,5·Isc = 15,75 → 16 A", () => {
    const r = pvStringSigortaSecimi.compute({ modulIsc_A: 10.5, paralelStringSayisi: 4, modulAzamiSeriSigorta_A: 20 });
    expect(r.value.sigortaAnma_A).toBe(16);
    expect(r.intermediates.tersAkim_A as number).toBeCloseTo(31.5, 9);
    expect(r.intermediates.korumaGerekli).toBe("evet");
    expect(r.intermediates.ustSinir_A as number).toBeCloseTo(20, 9);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("2 string: Irev = Isc < Irm → koruma gerekmez", () => {
    const r = pvStringSigortaSecimi.compute({ modulIsc_A: 10.5, paralelStringSayisi: 2, modulAzamiSeriSigorta_A: 20 });
    expect(r.intermediates.korumaGerekli).toBe("hayır");
    expect(r.verdict?.status).toBe("uygun");
  });
  it("Irm = 15 A < 16 A (seçilen) → uygunsuz; tek string Irev = 0", () => {
    const r = pvStringSigortaSecimi.compute({ modulIsc_A: 10.5, paralelStringSayisi: 4, modulAzamiSeriSigorta_A: 15 });
    expect(r.verdict?.status).toBe("uygunsuz");
    expect(pvStringSigortaSecimi.compute({ modulIsc_A: 10.5, paralelStringSayisi: 1, modulAzamiSeriSigorta_A: 20 }).intermediates.tersAkim_A).toBe(0);
  });
});
