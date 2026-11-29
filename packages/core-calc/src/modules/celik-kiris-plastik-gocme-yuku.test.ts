import { describe, it, expect } from "vitest";
import { celikKirisPlastikGocmeYuku } from "./celik-kiris-plastik-gocme-yuku";

const g = { wpl_cm3: 628, fy_MPa: 355, gammaM0: 1, aciklik_m: 6, mesnetTipi: "basit" as const };

describe("Plastik göçme yükü", () => {
  it("IPE300 Mp = 223,0 kNm; basit mesnet wu = 8·Mp/L² = 49,56 kN/m", () => {
    const r = celikKirisPlastikGocmeYuku.compute(g);
    expect(r.intermediates.Mp_kNm as number).toBeCloseTo(222.94, 2);
    expect(r.value.gocmeYuku_kNm).toBeCloseTo((8 * 222.94) / 36, 2);
  });
  it("ankastre-basit k = 11,657; iki ankastre k = 16 (basite göre 2 kat)", () => {
    const a = celikKirisPlastikGocmeYuku.compute({ ...g, mesnetTipi: "ankastre_basit" });
    expect(a.intermediates.k_katsayisi as number).toBeCloseTo(11.6569, 4);
    const b = celikKirisPlastikGocmeYuku.compute({ ...g, mesnetTipi: "ankastre_ankastre" });
    expect(b.value.gocmeYuku_kNm / celikKirisPlastikGocmeYuku.compute(g).value.gocmeYuku_kNm).toBeCloseTo(2, 9);
  });
});
