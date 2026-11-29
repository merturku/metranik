import { describe, it, expect } from "vitest";
import { aydinlatmaYillikEnerjiLeni } from "./aydinlatma-yillik-enerji-leni";

const g = { kurulanGuc_W: 5000, sabitAydinlikFaktoru: 0.9, doluluk_FO: 0.8, gunisigi_FD: 0.9, gunduzSaat_h: 2000, geceSaat_h: 250, beklemeGucu_W: 100, alan_m2: 500 };

describe("LENI (EN 15193-1)", () => {
  it("W_L = 4500·1690/1000 = 7605 kWh; Wp = 651 kWh; LENI = 16,512", () => {
    const r = aydinlatmaYillikEnerjiLeni.compute(g);
    expect(r.intermediates.aydinlatmaEnerjisi_kWh as number).toBeCloseTo(7605, 6);
    expect(r.intermediates.beklemeEnerjisi_kWh as number).toBeCloseTo(651, 6);
    expect(r.value.leni_kWhm2yil).toBeCloseTo(16.512, 6);
  });
  it("tüm faktörler 1, bekleme 0: LENI = P·t/(1000·A)", () => {
    const r = aydinlatmaYillikEnerjiLeni.compute({ ...g, sabitAydinlikFaktoru: 1, doluluk_FO: 1, gunisigi_FD: 1, beklemeGucu_W: 0 });
    expect(r.value.leni_kWhm2yil).toBeCloseTo((5000 * 2250) / 1000 / 500, 9);
  });
  it("8760 h aşımı reddedilir", () => {
    expect(aydinlatmaYillikEnerjiLeni.inputSchema.safeParse({ ...g, gunduzSaat_h: 8700, geceSaat_h: 100 }).success).toBe(false);
  });
});
