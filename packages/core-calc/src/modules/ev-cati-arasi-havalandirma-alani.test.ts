import { describe, it, expect } from "vitest";
import { evCatiArasiHavalandirmaAlani } from "./ev-cati-arasi-havalandirma-alani";

const g = { catiArasiTabanAlani_m2: 120, oranPayda: 150, izgaraSerbestAlanOrani: 0.5, birimIzgaraBrutAlani_m2: 0.1 };

describe("Çatı arası havalandırma", () => {
  it("120/150 = 0,8 m² net; brüt 1,6 m²; 0,1 m²'lik 16 ızgara", () => {
    const r = evCatiArasiHavalandirmaAlani.compute(g);
    expect(r.value.netSerbestAlan_m2).toBeCloseTo(0.8, 10);
    expect(r.intermediates.brut_aciklik_m2 as number).toBeCloseTo(1.6, 10);
    expect(r.intermediates.toplam_izgara_adedi).toBe(16);
    expect(r.intermediates.ust_bolge_en_az_m2 as number).toBeCloseTo(0.4, 10);
  });
  it("1/300 oranı alanı yarıya indirir; tam kat sınırda gereksiz ızgara eklenmez", () => {
    expect(evCatiArasiHavalandirmaAlani.compute({ ...g, oranPayda: 300 }).value.netSerbestAlan_m2).toBeCloseTo(0.4, 10);
    expect(evCatiArasiHavalandirmaAlani.compute({ ...g, birimIzgaraBrutAlani_m2: 0.2 }).intermediates.toplam_izgara_adedi).toBe(8);
  });
});
