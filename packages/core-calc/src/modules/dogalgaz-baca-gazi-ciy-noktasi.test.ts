import { describe, it, expect } from "vitest";
import { dogalgazBacaGaziCiyNoktasi } from "./dogalgaz-baca-gazi-ciy-noktasi";

describe("Baca gazı çiy noktası", () => {
  it("λ = 1: x = 2/10,524; çiy noktası ≈ 59 °C (literatür 57–59 °C)", () => {
    const r = dogalgazBacaGaziCiyNoktasi.compute({ fazlaHavaKatsayisi: 1, atmosferBasinci_kPa: 101.325, kazanDonusSuyuSicakligi_C: 40 });
    expect(r.intermediates.su_buhari_mol_orani as number).toBeCloseTo(2 / 10.524, 9);
    expect(r.value.ciyNoktasi_C).toBeGreaterThan(58);
    expect(r.value.ciyNoktasi_C).toBeLessThan(60);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("fazla hava çiy noktasını düşürür; ters Magnus ile pw geri bulunur", () => {
    const a = dogalgazBacaGaziCiyNoktasi.compute({ fazlaHavaKatsayisi: 1.2, atmosferBasinci_kPa: 101.325, kazanDonusSuyuSicakligi_C: 70 });
    const td = a.value.ciyNoktasi_C;
    expect(td).toBeLessThan(57);
    const psat = 6.112 * Math.exp((17.62 * td) / (243.12 + td));
    expect(psat / 10).toBeCloseTo(a.intermediates.su_buhari_kismi_basinci_kPa as number, 9);
    expect(a.verdict?.status).toBe("sinirda");
  });
});
