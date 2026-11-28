import { describe, it, expect } from "vitest";
import { kabloGecirgenEnerjiKorumaKontrolu } from "./kablo-gecirgen-enerji-koruma-kontrolu";

const g = { k: 115, kesit_mm2: 2.5, gecirgenEnerji_A2s: 60000 };

describe("Kablo I²t koruma kontrolü", () => {
  it("Cu/PVC 2,5 mm²: k²S² = 82 656 A²s; 60 000 → uygun (0,726)", () => {
    const r = kabloGecirgenEnerjiKorumaKontrolu.compute(g);
    expect(r.value.kabloDayanimi_A2s).toBeCloseTo(82656.25, 6);
    expect(r.intermediates.kullanim_orani as number).toBeCloseTo(60000 / 82656.25, 10);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("sınır ve aşım", () => {
    expect(kabloGecirgenEnerjiKorumaKontrolu.compute({ ...g, gecirgenEnerji_A2s: 80000 }).verdict?.status).toBe("sinirda");
    expect(kabloGecirgenEnerjiKorumaKontrolu.compute({ ...g, gecirgenEnerji_A2s: 90000 }).verdict?.status).toBe("uygunsuz");
  });
  it("minimum kesitte oran 1'dir", () => {
    const smin = kabloGecirgenEnerjiKorumaKontrolu.compute(g).intermediates.minimum_kesit_mm2 as number;
    expect(kabloGecirgenEnerjiKorumaKontrolu.compute({ ...g, kesit_mm2: smin }).intermediates.kullanim_orani as number).toBeCloseTo(1, 10);
  });
});
