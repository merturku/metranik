import { describe, it, expect } from "vitest";
import { isitmaSistemiIsinmaSuresi } from "./isitma-sistemi-isinma-suresi";

const g = { suHacmi_L: 500, celikKutlesi_kg: 300, baslangicSicakligi_C: 20, hedefSicaklik_C: 80, kazanGucu_kW: 40, ortalamaKayip_kW: 10 };

describe("Hidronik sistem ısınma süresi", () => {
  it("C = 500·4,186 + 300·0,49 = 2240 kJ/K; E = 134 400 kJ; t = 134400/30/60 = 74,67 dk", () => {
    const r = isitmaSistemiIsinmaSuresi.compute(g);
    expect(r.intermediates.isilKapasite_kJK as number).toBeCloseTo(2240, 6);
    expect(r.value.sure_dk as number).toBeCloseTo(74.667, 2);
  });
  it("kayıp ≥ kazan gücü → null + uygunsuz", () => {
    const r = isitmaSistemiIsinmaSuresi.compute({ ...g, ortalamaKayip_kW: 40 });
    expect(r.value.sure_dk).toBeNull();
    expect(r.verdict?.status).toBe("uygunsuz");
  });
  it("hedef ≤ başlangıç Zod ile reddedilir", () => {
    expect(isitmaSistemiIsinmaSuresi.inputSchema.safeParse({ ...g, hedefSicaklik_C: 20 }).success).toBe(false);
  });
});
