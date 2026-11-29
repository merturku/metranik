import { describe, it, expect } from "vitest";
import { celikKolonEksenelEgilmeEtkilesimi } from "./celik-kolon-eksenel-egilme-etkilesimi";

const g = { nEd_kN: 500, nRd_kN: 1500, myEd_kNm: 100, myRd_kNm: 250, mzEd_kNm: 20, mzRd_kNm: 80 };

describe("Çelik kolon etkileşimi", () => {
  it("500/1500 + 100/250 + 20/80 = 0,98333 → sınırda", () => {
    const r = celikKolonEksenelEgilmeEtkilesimi.compute(g);
    expect(r.value.etkilesimOrani).toBeCloseTo(1 / 3 + 0.4 + 0.25, 9);
    expect(r.verdict?.status).toBe("sinirda");
  });
  it("300 kN → 0,85 uygun; 700 kN → 1,1167 uygunsuz", () => {
    expect(celikKolonEksenelEgilmeEtkilesimi.compute({ ...g, nEd_kN: 300 }).verdict?.status).toBe("uygun");
    const r = celikKolonEksenelEgilmeEtkilesimi.compute({ ...g, nEd_kN: 700 });
    expect(r.value.etkilesimOrani).toBeCloseTo(700 / 1500 + 0.65, 9);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
});
