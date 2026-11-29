import { describe, it, expect } from "vitest";
import { solHavaSicakligi } from "./sol-hava-sicakligi";

const g = {
  disHavaSicakligi_C: 35,
  yuzeyAbsorptivitesi: 0.9,
  yuzeyEmisivitesi: 0.9,
  gunesIsinimi_Wm2: 800,
  disTasinimKatsayisi_Wm2K: 17,
  yuzeyYonu: "dusey" as const,
  uDegeri_Wm2K: 0.5,
  icSicaklik_C: 24,
};

describe("Sol-air sıcaklığı", () => {
  it("düşey yüzey: 35 + 0,9·800/17 = 77,353 °C", () => {
    const r = solHavaSicakligi.compute(g);
    expect(r.value.solHavaSicakligi_C).toBeCloseTo(35 + 720 / 17, 9);
    expect(r.value.solHavaSicakligi_C).toBeCloseTo(77.353, 3);
  });
  it("yatay yüzey gökyüzü kaybıyla 0,9·63/17 = 3,335 K düşer; ısı akışı U·(Te−Ti)", () => {
    const r = solHavaSicakligi.compute({ ...g, yuzeyYonu: "yatay" });
    expect(r.value.solHavaSicakligi_C).toBeCloseTo(74.018, 3);
    expect(r.intermediates.isiAkisi_Wm2 as number).toBeCloseTo(0.5 * (r.value.solHavaSicakligi_C - 24), 9);
  });
  it("güneş yokken Te = dış hava (düşey)", () => {
    expect(solHavaSicakligi.compute({ ...g, gunesIsinimi_Wm2: 0 }).value.solHavaSicakligi_C).toBeCloseTo(35, 9);
  });
});
