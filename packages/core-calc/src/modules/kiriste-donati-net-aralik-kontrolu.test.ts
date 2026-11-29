import { describe, it, expect } from "vitest";
import { kiristeDonatiNetAralikKontrolu } from "./kiriste-donati-net-aralik-kontrolu";

const g = { b_mm: 300, pasPayi_mm: 30, etriyeCapi_mm: 8, donatiCapi_mm: 20, adet: 4, agregaDmax_mm: 20 };

describe("Kirişte donatı net aralık kontrolü", () => {
  it("b=300: net = (300−76−80)/3 = 48 mm; smin = max(20; 25; 20) = 25 → uygun", () => {
    const r = kiristeDonatiNetAralikKontrolu.compute(g);
    expect(r.value.netAralik_mm).toBeCloseTo(48, 9);
    expect(r.intermediates.minNetAralik_mm).toBe(25);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("gereken genişlik 231 mm, tek sıra azami 5 adet", () => {
    const r = kiristeDonatiNetAralikKontrolu.compute(g);
    expect(r.intermediates.gerekliKirisGenisligi_mm).toBeCloseTo(231, 9);
    expect(r.intermediates.tekSiraMaksAdet).toBe(5);
  });
  it("6 Ø20 aynı kirişe sığmaz → uygunsuz; gerekli genişlikte net = smin", () => {
    expect(kiristeDonatiNetAralikKontrolu.compute({ ...g, adet: 6 }).verdict?.status).toBe("uygunsuz");
    const b = kiristeDonatiNetAralikKontrolu.compute({ ...g, adet: 6 }).intermediates.gerekliKirisGenisligi_mm as number;
    expect(kiristeDonatiNetAralikKontrolu.compute({ ...g, adet: 6, b_mm: b }).value.netAralik_mm).toBeCloseTo(25, 9);
  });
});
