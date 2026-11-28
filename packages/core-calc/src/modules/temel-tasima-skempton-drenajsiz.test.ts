import { describe, it, expect } from "vitest";
import { temelTasimaSkemptonDrenajsiz } from "./temel-tasima-skempton-drenajsiz";

const g = { cu_kPa: 50, B_m: 2, L_m: 2, D_m: 1, birimHacimAgirlik_kN_m3: 18, guvenlikKatsayisi: 3, uygulananBasinc_kPa: 100 };

describe("Skempton drenajsız taşıma gücü", () => {
  it("kare temel: Nc = 5·1,2·1,1 = 6,6; qnet 330, qbrüt 348, qizin 110", () => {
    const r = temelTasimaSkemptonDrenajsiz.compute(g);
    expect(r.intermediates.Nc as number).toBeCloseTo(6.6, 10);
    expect(r.intermediates["net_taşıma_gücü_kPa"] as number).toBeCloseTo(330, 8);
    expect(r.intermediates["brut_taşıma_gücü_kPa"] as number).toBeCloseTo(348, 8);
    expect(r.value.izinVerilenNetBasinc_kPa).toBeCloseTo(110, 8);
    // net uygulanan = 100 − 18 = 82 → 0,745
    expect(r.verdict?.status).toBe("uygun");
  });
  it("şerit yüzeysel temel Nc = 5; D/B = 2,5'te süreklilik (7,5)", () => {
    expect(temelTasimaSkemptonDrenajsiz.compute({ ...g, L_m: 1e9, D_m: 0 }).intermediates.Nc as number).toBeCloseTo(5, 6);
    const a = temelTasimaSkemptonDrenajsiz.compute({ ...g, L_m: 1e9, D_m: 5 }).intermediates.Nc as number;
    const b = temelTasimaSkemptonDrenajsiz.compute({ ...g, L_m: 1e9, D_m: 5.0001 }).intermediates.Nc as number;
    expect(a).toBeCloseTo(7.5, 5);
    expect(b).toBeCloseTo(7.5, 3);
  });
  it("aşırı basınç → uygunsuz; L < B reddedilir", () => {
    expect(temelTasimaSkemptonDrenajsiz.compute({ ...g, uygulananBasinc_kPa: 400 }).verdict?.status).toBe("uygunsuz");
    expect(temelTasimaSkemptonDrenajsiz.inputSchema.safeParse({ ...g, L_m: 1 }).success).toBe(false);
  });
});
