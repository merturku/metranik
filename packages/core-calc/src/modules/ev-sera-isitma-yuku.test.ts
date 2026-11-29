import { describe, it, expect } from "vitest";
import { evSeraIsitmaYuku } from "./ev-sera-isitma-yuku";

const g = { kaplamaAlani_m2: 150, kaplamaU_Wm2K: 3, seraHacmi_m3: 300, havaDegisimi_1h: 1, perdeAzalmasi_oran: 0, icSicaklik_C: 15, disSicaklik_C: -5, zeminAlani_m2: 100 };

describe("Sera ısıtma yükü", () => {
  it("(450 + 102)·20 = 11 040 W = 11,04 kW; 110,4 W/m²", () => {
    const r = evSeraIsitmaYuku.compute(g);
    expect(r.value.isitmaYuku_kW).toBeCloseTo(11.04, 9);
    expect(r.intermediates.birimAlanYuku_Wm2 as number).toBeCloseTo(110.4, 9);
  });
  it("%30 gece perdesi: (315 + 102)·20 = 8,34 kW; dış ≥ iç sıcaklıkta yük 0", () => {
    expect(evSeraIsitmaYuku.compute({ ...g, perdeAzalmasi_oran: 0.3 }).value.isitmaYuku_kW).toBeCloseTo(8.34, 9);
    expect(evSeraIsitmaYuku.compute({ ...g, disSicaklik_C: 20 }).value.isitmaYuku_kW).toBe(0);
  });
});
