import { describe, it, expect } from "vitest";
import { betonSuBuharlasmaHiziMenzel } from "./beton-su-buharlasma-hizi-menzel";

describe("Menzel buharlaşma hızı", () => {
  it("Tc = Ta = 30 °C, %50 nem, 20 km/h: E = 5·48^2,5·0,5·24·10⁻⁶", () => {
    const r = betonSuBuharlasmaHiziMenzel.compute({ betonSicakligi_C: 30, havaSicakligi_C: 30, bagilNem_pct: 50, ruzgarHizi_kmh: 20 });
    const beklenen = 5 * Math.pow(48, 2.5) * 0.5 * 24 * 1e-6;
    expect(r.value.buharlasmaHizi_kgm2h).toBeCloseTo(beklenen, 9);
    expect(r.value.buharlasmaHizi_kgm2h).toBeCloseTo(0.96, 2);
    expect(r.verdict?.status).toBe("sinirda");
  });
  it("nem %100 ve sıcaklıklar eşit → 0; sıcak/kuru/rüzgârlı → uygunsuz", () => {
    expect(betonSuBuharlasmaHiziMenzel.compute({ betonSicakligi_C: 25, havaSicakligi_C: 25, bagilNem_pct: 100, ruzgarHizi_kmh: 30 }).value.buharlasmaHizi_kgm2h).toBe(0);
    expect(betonSuBuharlasmaHiziMenzel.compute({ betonSicakligi_C: 32, havaSicakligi_C: 35, bagilNem_pct: 30, ruzgarHizi_kmh: 25 }).verdict?.status).toBe("uygunsuz");
    expect(betonSuBuharlasmaHiziMenzel.compute({ betonSicakligi_C: 15, havaSicakligi_C: 15, bagilNem_pct: 80, ruzgarHizi_kmh: 5 }).verdict?.status).toBe("uygun");
  });
});
