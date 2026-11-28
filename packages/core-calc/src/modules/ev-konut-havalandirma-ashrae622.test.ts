import { describe, it, expect } from "vitest";
import { evKonutHavalandirmaAshrae622 } from "./ev-konut-havalandirma-ashrae622";

const g = { zeminAlani_m2: 100, yatakOdasiSayisi: 3, infiltrasyonKredisi_L_s: 0, hacim_m3: 250 };

describe("ASHRAE 62.2 konut havalandırma", () => {
  it("100 m², 3 yatak odası: 15 + 14 = 29 L/s = 104,4 m³/h; 0,418 1/h", () => {
    const r = evKonutHavalandirmaAshrae622.compute(g);
    expect(r.intermediates.toplam_gerekli_L_s as number).toBeCloseTo(29, 10);
    expect(r.intermediates.fan_debisi_m3_h as number).toBeCloseTo(104.4, 8);
    expect(r.intermediates.hava_degisim_sayisi_1_h as number).toBeCloseTo(104.4 / 250, 8);
  });
  it("infiltrasyon kredisi düşülür; fazlası debiyi sıfıra indirir", () => {
    expect(evKonutHavalandirmaAshrae622.compute({ ...g, infiltrasyonKredisi_L_s: 9 }).value.fanDebisi_L_s).toBeCloseTo(20, 10);
    expect(evKonutHavalandirmaAshrae622.compute({ ...g, infiltrasyonKredisi_L_s: 50 }).value.fanDebisi_L_s).toBe(0);
  });
});
