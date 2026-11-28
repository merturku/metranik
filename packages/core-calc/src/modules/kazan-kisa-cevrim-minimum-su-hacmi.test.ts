import { describe, it, expect } from "vitest";
import { kazanKisaCevrimMinimumSuHacmi } from "./kazan-kisa-cevrim-minimum-su-hacmi";

const g = { kazanMinGucu_kW: 30, anlikYuk_kW: 10, minYanmaSuresi_dk: 5, sicaklikBandi_K: 10, mevcutSuHacmi_L: 100 };

describe("Kazan kısa çevrim su hacmi", () => {
  it("20 kW × 300 s = 6000 kJ; V = 6000/(4,186·10) = 143,3 L", () => {
    const r = kazanKisaCevrimMinimumSuHacmi.compute(g);
    expect(r.value.gerekliSuHacmi_L).toBeCloseTo(6000 / 4.186 / 10, 6);
    expect(r.value.gerekliSuHacmi_L).toBeCloseTo(143.3, 1);
    expect(r.intermediates.eksik_hacim_L as number).toBeCloseTo(43.3, 1);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
  it("yeterli hacimde uygun; yük ≥ Qmin → hacim 0", () => {
    expect(kazanKisaCevrimMinimumSuHacmi.compute({ ...g, mevcutSuHacmi_L: 200 }).verdict?.status).toBe("uygun");
    expect(kazanKisaCevrimMinimumSuHacmi.compute({ ...g, anlikYuk_kW: 35 }).value.gerekliSuHacmi_L).toBe(0);
  });
});
