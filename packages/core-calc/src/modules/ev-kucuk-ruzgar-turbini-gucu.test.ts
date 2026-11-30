import { describe, it, expect } from "vitest";
import { evKucukRuzgarTurbiniGucu } from "./ev-kucuk-ruzgar-turbini-gucu";

describe("Küçük rüzgâr türbini gücü", () => {
  it("D = 3 m, v = 8 m/s, Cp = 0,35, η = 0,9, ρ = 1,225: P ≈ 698,3 W", () => {
    const r = evKucukRuzgarTurbiniGucu.compute({ rotorCapi_m: 3, ruzgarHizi_ms: 8, Cp: 0.35, verimJenerator: 0.9, yogunluk_kgm3: 1.225 });
    const beklenen = 0.5 * 1.225 * Math.PI * 2.25 * 512 * 0.35 * 0.9;
    expect(r.value.P_W).toBeCloseTo(beklenen, 6);
    expect(r.value.P_W).toBeCloseTo(698.3, 0);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("hız iki katına çıkınca güç 8 katı (v³)", () => {
    const a = evKucukRuzgarTurbiniGucu.compute({ rotorCapi_m: 2, ruzgarHizi_ms: 4, Cp: 0.3, verimJenerator: 0.85, yogunluk_kgm3: 1.2 });
    const b = evKucukRuzgarTurbiniGucu.compute({ rotorCapi_m: 2, ruzgarHizi_ms: 8, Cp: 0.3, verimJenerator: 0.85, yogunluk_kgm3: 1.2 });
    expect(b.value.P_W / a.value.P_W).toBeCloseTo(8, 9);
  });
  it("Cp > 16/27 → uygunsuz", () => {
    const r = evKucukRuzgarTurbiniGucu.compute({ rotorCapi_m: 2, ruzgarHizi_ms: 6, Cp: 0.65, verimJenerator: 0.9, yogunluk_kgm3: 1.225 });
    expect(r.verdict?.status).toBe("uygunsuz");
  });
});
