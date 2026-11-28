import { describe, it, expect } from "vitest";
import { evGunesSuIsitmaTasarrufu } from "./ev-gunes-su-isitma-tasarrufu";

const g = { kollektorAlani_m2: 4, yillikIsinim_kWh_m2: 1500, ortalamaVerim: 0.45, sistemKaybi: 0.15, yillikSicakSuIhtiyaci_kWh: 3000, yedekIsiticiVerimi: 0.9, yakitFiyati_TL_kWh: 2, yatirim_TL: 20000 };

describe("Güneşli su ısıtma", () => {
  it("Qsol = 4·1500·0,45·0,85 = 2295; f = 0,765; yakıt 2550 kWh; 5100 ₺", () => {
    const r = evGunesSuIsitmaTasarrufu.compute(g);
    expect(r.intermediates.yillik_gunes_enerjisi_kWh as number).toBeCloseTo(2295, 8);
    expect(r.value.gunesPayi).toBeCloseTo(0.765, 10);
    expect(r.intermediates.yakit_tasarrufu_kWh as number).toBeCloseTo(2550, 6);
    expect(r.intermediates.yillik_tasarruf_TL as number).toBeCloseTo(5100, 6);
    expect(r.intermediates.geri_odeme_yil as number).toBeCloseTo(20000 / 5100, 8);
  });
  it("aşırı alan → pay 1'e sınırlanır, fazla üretim ve uyarı", () => {
    const r = evGunesSuIsitmaTasarrufu.compute({ ...g, kollektorAlani_m2: 10 });
    expect(r.value.gunesPayi).toBe(1);
    expect(r.intermediates.fazla_uretim_kWh as number).toBeGreaterThan(0);
    expect(r.verdict?.status).toBe("sinirda");
  });
});
