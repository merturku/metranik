import { describe, it, expect } from "vitest";
import { boruKalanOmurKorozyonHizi } from "./boru-kalan-omur-korozyon-hizi";

const g = { oncekiKalinlik_mm: 8, guncelKalinlik_mm: 7.2, olcumAraligi_yil: 8, gerekliMinKalinlik_mm: 5 };

describe("Boru kalan ömür", () => {
  it("CR = 0,1 mm/yıl; RL = 2,2/0,1 = 22 yıl; aralık min(11; 10) = 10", () => {
    const r = boruKalanOmurKorozyonHizi.compute(g);
    expect(r.intermediates.korozyon_hizi_mm_yil as number).toBeCloseTo(0.1, 10);
    expect(r.value.kalanOmur_yil).toBeCloseTo(22, 8);
    expect(r.intermediates.azami_muayene_araligi_yil as number).toBe(10);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("kısa kalan ömür sınırda; marj ≤ 0 → 0 ve uygunsuz; CR = 0 → null", () => {
    expect(boruKalanOmurKorozyonHizi.compute({ ...g, gerekliMinKalinlik_mm: 6.9 }).verdict?.status).toBe("sinirda");
    const b = boruKalanOmurKorozyonHizi.compute({ ...g, gerekliMinKalinlik_mm: 7.5 });
    expect(b.value.kalanOmur_yil).toBe(0);
    expect(b.verdict?.status).toBe("uygunsuz");
    expect(boruKalanOmurKorozyonHizi.compute({ ...g, guncelKalinlik_mm: 8 }).value.kalanOmur_yil).toBeNull();
  });
  it("güncel > önceki reddedilir", () => {
    expect(boruKalanOmurKorozyonHizi.inputSchema.safeParse({ ...g, guncelKalinlik_mm: 9 }).success).toBe(false);
  });
});
