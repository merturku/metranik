import { describe, it, expect } from "vitest";
import { pvSebekeGerilimYukselmesi } from "./pv-sebeke-gerilim-yukselmesi";

const g = { gesGucu_kW: 50, gucFaktoru: 1, reaktifDavranis: "birim" as const, hatDirenci_ohm: 0.1, hatReaktansi_ohm: 0.05, sebekeGerilimi_V: 400, izinVerilenYukselme_pct: 3 };

describe("GES gerilim yükselmesi", () => {
  it("birim güç faktöründe ΔU = P·R/U = 12,5 V → %3,125 → uygunsuz", () => {
    const r = pvSebekeGerilimYukselmesi.compute(g);
    expect(r.intermediates.delta_U_V as number).toBeCloseTo(12.5, 9);
    expect(r.value.gerilimYukselmesi_pct).toBeCloseTo(3.125, 9);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
  it("endüktif davranış yükselmeyi azaltır (cosφ 0,95: Q = −P·tanφ)", () => {
    const r = pvSebekeGerilimYukselmesi.compute({ ...g, reaktifDavranis: "endiktif", gucFaktoru: 0.95 });
    const tan = Math.tan(Math.acos(0.95));
    const beklenen = (50000 * 0.1 - 50000 * tan * 0.05) / 400 / 400 * 100;
    expect(r.value.gerilimYukselmesi_pct).toBeCloseTo(beklenen, 9);
    expect(r.value.gerilimYukselmesi_pct).toBeLessThan(3.125);
    expect(r.verdict?.status).toBe("sinirda");
  });
});
