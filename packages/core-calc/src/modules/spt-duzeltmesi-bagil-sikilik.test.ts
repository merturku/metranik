import { describe, it, expect } from "vitest";
import { sptDuzeltmesiBagilSikilik } from "./spt-duzeltmesi-bagil-sikilik";

const g = { N_olculen: 20, enerjiOrani_yuzde: 60, CB: 1.05, CS: 1, CR: 0.85, efektifDusey_kPa: 100 };

describe("SPT düzeltmeleri", () => {
  it("N60 = 20·1,05·0,85 = 17,85; σ'v = Pa → CN = 1; Dr = 100√(17,85/60)", () => {
    const r = sptDuzeltmesiBagilSikilik.compute(g);
    expect(r.intermediates.N60 as number).toBeCloseTo(17.85, 10);
    expect(r.value.N1_60).toBeCloseTo(17.85, 10);
    expect(r.intermediates.bagil_sikilik_Dr_yuzde as number).toBeCloseTo(100 * Math.sqrt(17.85 / 60), 8);
  });
  it("CN üst sınırı 1,7; ER = 90 → N60 1,5 katı", () => {
    expect(sptDuzeltmesiBagilSikilik.compute({ ...g, efektifDusey_kPa: 10 }).intermediates.CN).toBe(1.7);
    expect(sptDuzeltmesiBagilSikilik.compute({ ...g, enerjiOrani_yuzde: 90 }).intermediates.N60 as number).toBeCloseTo(17.85 * 1.5, 10);
    expect(sptDuzeltmesiBagilSikilik.compute({ ...g, efektifDusey_kPa: 400 }).intermediates.CN as number).toBeCloseTo(0.5, 10);
  });
  it("Dr %100'e sınırlanır", () => {
    expect(sptDuzeltmesiBagilSikilik.compute({ ...g, N_olculen: 200 }).intermediates.bagil_sikilik_Dr_yuzde).toBe(100);
  });
});
