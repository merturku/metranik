import { describe, it, expect } from "vitest";
import { evGecePanjurIsiTasarrufu } from "./ev-gece-panjur-isi-tasarrufu";

const g = { pencereAlani_m2: 4, mevcutU_W_m2K: 2.8, ekDirenc_m2K_W: 0.2, kapaliSaat_gun: 10, dereceGun_Kgun: 2500, enerjiFiyati_TL_kWh: 2, yatirim_TL: 3000 };

describe("Gece panjur tasarrufu", () => {
  it("U' = 1/(1/2,8 + 0,2) = 1,7949; tasarruf = 4·ΔU·2500·10/1000", () => {
    const r = evGecePanjurIsiTasarrufu.compute(g);
    const uy = 1 / (1 / 2.8 + 0.2);
    expect(r.intermediates.gece_U_W_m2K as number).toBeCloseTo(uy, 10);
    expect(r.value.yillikTasarruf_kWh).toBeCloseTo(4 * (2.8 - uy) * 2500 * 10 / 1000, 8);
    expect(r.value.yillikTasarruf_kWh).toBeCloseTo(100.5, 0);
  });
  it("ek direnç 0 → tasarruf 0 ve geri ödeme tanımsız", () => {
    const r = evGecePanjurIsiTasarrufu.compute({ ...g, ekDirenc_m2K_W: 0 });
    expect(r.value.yillikTasarruf_kWh).toBeCloseTo(0, 10);
    expect(r.intermediates.geri_odeme_yil).toBe("—");
  });
});
