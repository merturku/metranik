import { describe, it, expect } from "vitest";
import { evIsitilmayanMahalSicakligi } from "./ev-isitilmayan-mahal-sicakligi";

const g = { isitilanIletim_WK: 30, disariIletim_WK: 20, mahalHacmi_m3: 50, mahalHavaDegisimi_1h: 0.5, icSicaklik_C: 20, disSicaklik_C: 0 };

describe("Isıtılmayan mahal sıcaklığı", () => {
  it("Hue = 20 + 0,34·0,5·50 = 28,5; b = 0,48718; θu = 600/58,5 = 10,256 °C; Q = 292,31 W", () => {
    const r = evIsitilmayanMahalSicakligi.compute(g);
    expect(r.intermediates.H_ue_WK as number).toBeCloseTo(28.5, 9);
    expect(r.intermediates.b_faktoru as number).toBeCloseTo(28.5 / 58.5, 9);
    expect(r.value.mahalSicakligi_C).toBeCloseTo(10.2564, 4);
    expect(r.intermediates.isitilandanKayip_W as number).toBeCloseTo((30 * 28.5 * 20) / 58.5, 6);
  });
  it("θu = θi + b(θe − θi) ve dışarıya hiç bağlantı yoksa θu = θi", () => {
    const r = evIsitilmayanMahalSicakligi.compute(g);
    const b = r.intermediates.b_faktoru as number;
    expect(r.value.mahalSicakligi_C).toBeCloseTo(20 + b * (0 - 20), 9);
    const yalitik = evIsitilmayanMahalSicakligi.compute({ ...g, disariIletim_WK: 0, mahalHavaDegisimi_1h: 0 });
    expect(yalitik.value.mahalSicakligi_C).toBeCloseTo(20, 9);
  });
});
