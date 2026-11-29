import { describe, it, expect } from "vitest";
import { evAlcipanBolmeDuvarMetraji } from "./ev-alcipan-bolme-duvar-metraji";

const g = { duvarUzunlugu_m: 5, duvarYuksekligi_m: 2.6, aciklikAlani_m2: 0, yuzSayisi: "2" as const, katSayisi: 2, levhaEn_m: 1.2, levhaBoy_m: 2.4, dikmeAraligi_m: 0.6, profilBoyu_m: 3, vidaAdetM2: 20, firePayi_pct: 10 };

describe("Alçıpan bölme duvar metrajı", () => {
  it("13 m² × 2 yüz × 2 kat = 52 m²; ×1,1/2,88 = 19,86 → 20 levha", () => {
    const r = evAlcipanBolmeDuvarMetraji.compute(g);
    expect(r.intermediates.levhaYuzeyAlani_m2 as number).toBeCloseTo(52, 9);
    expect(r.value.levhaAdedi).toBe(20);
  });
  it("dikme ⌈5/0,6⌉+1 = 10; profil 10 m → 4 adet; vida 1040", () => {
    const r = evAlcipanBolmeDuvarMetraji.compute(g);
    expect(r.intermediates.dikmeAdedi).toBe(10);
    expect(r.intermediates.yatayProfilAdedi).toBe(4);
    expect(r.intermediates.vidaAdedi).toBe(1040);
  });
  it("kapı açıklığı alanı düşülür (2 m²)", () => {
    expect(evAlcipanBolmeDuvarMetraji.compute({ ...g, aciklikAlani_m2: 2 }).intermediates.netDuvarAlani_m2 as number).toBeCloseTo(11, 9);
  });
});
