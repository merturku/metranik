import { describe, it, expect } from "vitest";
import { evKademeliElektrikTarifesiFatura } from "./ev-kademeli-elektrik-tarifesi-fatura";

const g = { tuketim_kWh: 400, kademeLimiti_kWh: 240, birimFiyat1_TL_kWh: 2, birimFiyat2_TL_kWh: 3, sabitBedel_TL: 0, vergiOrani: 0.2 };

describe("Kademeli tarife faturası", () => {
  it("400 kWh: 240·2 + 160·3 = 960; ×1,2 = 1152", () => {
    const r = evKademeliElektrikTarifesiFatura.compute(g);
    expect(r.intermediates.enerji_bedeli_TL as number).toBeCloseTo(960, 8);
    expect(r.value.toplamFatura_TL).toBeCloseTo(1152, 8);
    expect(r.intermediates.ortalama_birim_fiyat_TL_kWh as number).toBeCloseTo(2.88, 8);
    expect(r.intermediates.marjinal_fiyat_TL_kWh as number).toBeCloseTo(3.6, 8);
  });
  it("limit altında tüm tüketim p1; sabit bedel matraha girer", () => {
    const r = evKademeliElektrikTarifesiFatura.compute({ ...g, tuketim_kWh: 100, sabitBedel_TL: 50 });
    expect(r.intermediates.kademe2_kWh).toBe(0);
    expect(r.value.toplamFatura_TL).toBeCloseTo((200 + 50) * 1.2, 8);
    expect(r.intermediates.marjinal_fiyat_TL_kWh as number).toBeCloseTo(2.4, 8);
  });
});
