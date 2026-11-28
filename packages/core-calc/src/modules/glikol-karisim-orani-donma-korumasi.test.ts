import { describe, it, expect } from "vitest";
import { glikolKarisimOraniDonmaKorumasi } from "./glikol-karisim-orani-donma-korumasi";

describe("Glikol karışım oranı", () => {
  it("−10 °C ve 5 K pay → −15 °C: 30 ile 40 arası enterpolasyon", () => {
    const r = glikolKarisimOraniDonmaKorumasi.compute({ minTasarimSicakligi_C: -10, guvenlikPayi_K: 5, sistemHacmi_L: 1000 });
    const beklenen = 30 + (10 * (-15 + 13.9)) / (-22.2 + 13.9);
    expect(r.value.glikolOrani_pct).toBeCloseTo(beklenen, 9);
    expect(r.value.glikolOrani_pct).toBeCloseTo(31.33, 2);
    expect(r.intermediates.glikol_hacmi_L as number).toBeCloseTo(beklenen * 10, 6);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("tablo düğümünde tam değer, 0 °C ve altı sınırlar", () => {
    expect(glikolKarisimOraniDonmaKorumasi.compute({ minTasarimSicakligi_C: -13.9, guvenlikPayi_K: 0, sistemHacmi_L: 100 }).value.glikolOrani_pct).toBeCloseTo(30, 9);
    expect(glikolKarisimOraniDonmaKorumasi.compute({ minTasarimSicakligi_C: 0, guvenlikPayi_K: 0, sistemHacmi_L: 100 }).value.glikolOrani_pct).toBe(0);
    const yuksek = glikolKarisimOraniDonmaKorumasi.compute({ minTasarimSicakligi_C: -25, guvenlikPayi_K: 0, sistemHacmi_L: 100 });
    expect(yuksek.verdict?.status).toBe("sinirda");
    const asiri = glikolKarisimOraniDonmaKorumasi.compute({ minTasarimSicakligi_C: -40, guvenlikPayi_K: 0, sistemHacmi_L: 100 });
    expect(asiri.value.glikolOrani_pct).toBeNull();
    expect(asiri.verdict?.status).toBe("uygunsuz");
  });
});
