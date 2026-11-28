import { describe, it, expect } from "vitest";
import { rcdKacakAkimSecimi } from "./rcd-kacak-akim-secimi";

const g = { toplamKacakAkim_mA: 40, temasGerilimiSiniri_V: 50, kacakAkimOrani: 0.3 };

describe("RCD seçimi", () => {
  it("40 mA / 0,3 = 133 mA → 300 mA; Ra,maks = 50/0,3 = 166,7 Ω", () => {
    const r = rcdKacakAkimSecimi.compute(g);
    expect(r.value.secilenIdn_mA).toBe(300);
    expect(r.intermediates.gerekli_min_IDn_mA as number).toBeCloseTo(133.333, 2);
    expect(r.intermediates.Ra_maks_ohm as number).toBeCloseTo(166.667, 2);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("8 mA → 30 mA; tam sınırda (9 mA/0,3 = 30) 30 mA seçilir", () => {
    expect(rcdKacakAkimSecimi.compute({ ...g, toplamKacakAkim_mA: 8 }).value.secilenIdn_mA).toBe(30);
    expect(rcdKacakAkimSecimi.compute({ ...g, toplamKacakAkim_mA: 9 }).value.secilenIdn_mA).toBe(30);
  });
  it("400 mA → seri aşılır, null + uygunsuz", () => {
    const r = rcdKacakAkimSecimi.compute({ ...g, toplamKacakAkim_mA: 400 });
    expect(r.value.secilenIdn_mA).toBeNull();
    expect(r.verdict?.status).toBe("uygunsuz");
  });
});
