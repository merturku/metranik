import { describe, it, expect } from "vitest";
import { paralelKabloSayisiAkimPaylasimi } from "./paralel-kablo-sayisi-akim-paylasimi";

const g = { tasarimAkimi_A: 900, tekKabloAkimKapasitesi_A: 400, gruplamaKatsayisi: 0.8 };

describe("Paralel kablo sayısı", () => {
  it("900/(400·0,8) = 2,81 → 3 kablo; her biri 300 A, yüklenme 0,9375", () => {
    const r = paralelKabloSayisiAkimPaylasimi.compute(g);
    expect(r.value.paralelKabloSayisi).toBe(3);
    expect(r.intermediates.kablo_basina_akim_A as number).toBeCloseTo(300, 8);
    expect(r.intermediates.yuklenme_orani as number).toBeCloseTo(0.9375, 8);
  });
  it("tam sınırda yukarı yuvarlanmaz (640 A → 2); tek kablo yeterli → 1", () => {
    expect(paralelKabloSayisiAkimPaylasimi.compute({ ...g, tasarimAkimi_A: 640 }).value.paralelKabloSayisi).toBe(2);
    expect(paralelKabloSayisiAkimPaylasimi.compute({ ...g, tasarimAkimi_A: 100 }).value.paralelKabloSayisi).toBe(1);
  });
  it("n > 4 → sınırda", () => {
    expect(paralelKabloSayisiAkimPaylasimi.compute({ ...g, tasarimAkimi_A: 1700 }).verdict?.status).toBe("sinirda");
  });
});
