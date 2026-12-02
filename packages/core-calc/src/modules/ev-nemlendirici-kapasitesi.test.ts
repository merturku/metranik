import { describe, it, expect } from "vitest";
import { evNemlendiriciKapasitesi } from "./ev-nemlendirici-kapasitesi";

describe("Ev nemlendirici kapasitesi", () => {
  it("100 m³, 0,5 1/h, 21 °C %45; dış 0 °C %80: W iç ≈ 6,93, W dış ≈ 3,02 g/kg, ≈ 5,6 L/gün", () => {
    const r = evNemlendiriciKapasitesi.compute({ hacim_m3: 100, havaDegisim_1h: 0.5, icSicaklik_C: 21, hedefRH_pct: 45, disSicaklik_C: 0, disRH_pct: 80 });
    expect(r.intermediates.Wic_gkg as number).toBeCloseTo(6.93, 1);
    expect(r.intermediates.Wdis_gkg as number).toBeCloseTo(3.02, 1);
    expect(r.value.litreGun).toBeCloseTo(5.64, 1);
  });
  it("hava değişimi iki katına çıkınca kapasite iki katı", () => {
    const a = evNemlendiriciKapasitesi.compute({ hacim_m3: 80, havaDegisim_1h: 0.3, icSicaklik_C: 20, hedefRH_pct: 40, disSicaklik_C: 5, disRH_pct: 70 });
    const b = evNemlendiriciKapasitesi.compute({ hacim_m3: 80, havaDegisim_1h: 0.6, icSicaklik_C: 20, hedefRH_pct: 40, disSicaklik_C: 5, disRH_pct: 70 });
    expect(b.value.litreGun / a.value.litreGun).toBeCloseTo(2, 9);
  });
  it("dış hava daha nemliyse 0 ve sınırda", () => {
    const r = evNemlendiriciKapasitesi.compute({ hacim_m3: 100, havaDegisim_1h: 0.5, icSicaklik_C: 20, hedefRH_pct: 30, disSicaklik_C: 25, disRH_pct: 90 });
    expect(r.value.litreGun).toBe(0);
    expect(r.verdict?.status).toBe("sinirda");
  });
});
