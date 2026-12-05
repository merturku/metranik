import { describe, it, expect } from "vitest";
import { paratonerIndirmeIletkeniSayisi as m } from "./paratoner-indirme-iletkeni-sayisi";

describe("Paratoner indirme iletkeni sayısı", () => {
  it("120 m çevre: sınıf III (15 m) → 8; sınıf II (10 m) → 12; sınıf IV (20 m) → 6", () => {
    expect(m.compute({ cevre_m: 120, sinif: "III" }).value.n).toBe(8);
    expect(m.compute({ cevre_m: 120, sinif: "II" }).value.n).toBe(12);
    expect(m.compute({ cevre_m: 120, sinif: "IV" }).value.n).toBe(6);
  });
  it("küçük çevrede en az 2 iletken", () => {
    expect(m.compute({ cevre_m: 15, sinif: "IV" }).value.n).toBe(2);
  });
  it("yuvarlama yukarı: 121 m sınıf III → 9, gerçekleşen aralık ≤ 15 m", () => {
    const r = m.compute({ cevre_m: 121, sinif: "III" });
    expect(r.value.n).toBe(9);
    expect(r.intermediates.gerceklesen_aralik_m as number).toBeLessThanOrEqual(15);
  });
});
