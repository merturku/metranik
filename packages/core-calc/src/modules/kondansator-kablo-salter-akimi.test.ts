import { describe, it, expect } from "vitest";
import { kondansatorKabloSalterAkimi } from "./kondansator-kablo-salter-akimi";

describe("Kondansatör kolu tasarım akımı", () => {
  it("50 kvar, 400 V: In = 72,17 A; ×1,43 = 103,2 A", () => {
    const r = kondansatorKabloSalterAkimi.compute({ guc_kvar: 50, hatGerilimi_V: 400, asiriAkimCarpani: 1.43 });
    expect(r.intermediates.anma_akimi_A as number).toBeCloseTo(50000 / (Math.sqrt(3) * 400), 8);
    expect(r.value.tasarimAkimi_A).toBeCloseTo(1.43 * 72.1688, 3);
  });
  it("çarpan 1 → tasarım akımı = anma akımı", () => {
    const r = kondansatorKabloSalterAkimi.compute({ guc_kvar: 25, hatGerilimi_V: 400, asiriAkimCarpani: 1 });
    expect(r.value.tasarimAkimi_A).toBeCloseTo(r.intermediates.anma_akimi_A as number, 10);
  });
});
