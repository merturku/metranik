import { describe, it, expect } from "vitest";
import { evHavuzOrtusuTasarrufu } from "./ev-havuz-ortusu-tasarrufu";

const g = { yuzeyAlani_m2: 32, buharlasmaIsiKaybi_Wm2: 150, ortuSuresi_saatGun: 12, kullanimGunu: 200, ortuEtkinligi: 0.9, isitmaVerimi: 0.9, enerjiFiyati_TLkWh: 2, ortuMaliyeti_TL: 10000 };

describe("Havuz örtüsü tasarrufu", () => {
  it("150·32·12·200·0,9/1000 = 10 368 kWh; su = 10368·3,6/2,43 = 15,36 m³", () => {
    const r = evHavuzOrtusuTasarrufu.compute(g);
    expect(r.value.yillikEnerjiTasarrufu_kWh).toBeCloseTo(10368, 6);
    expect(r.intermediates.tasarruf_edilen_su_m3 as number).toBeCloseTo(15.36, 6);
    expect(r.intermediates.yakit_tasarrufu_kWh as number).toBeCloseTo(11520, 6);
    expect(r.intermediates.geri_odeme_yil as number).toBeCloseTo(10000 / (11520 * 2), 9);
  });
  it("örtü süresi 0 → tasarruf 0 ve geri ödeme tanımsız", () => {
    const r = evHavuzOrtusuTasarrufu.compute({ ...g, ortuSuresi_saatGun: 0 });
    expect(r.value.yillikEnerjiTasarrufu_kWh).toBe(0);
    expect(r.intermediates.geri_odeme_yil).toBe("—");
  });
});
