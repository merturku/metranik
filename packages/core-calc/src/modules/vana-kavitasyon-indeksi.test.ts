import { describe, it, expect } from "vitest";
import { vanaKavitasyonIndeksi } from "./vana-kavitasyon-indeksi";

describe("Vana kavitasyon indeksi", () => {
  it("P1 4, P2 3, Pv 0,0234 bar → σ = 3,9766 uygun", () => {
    const r = vanaKavitasyonIndeksi.compute({ girisBasinci_barAbs: 4, cikisBasinci_barAbs: 3, buharBasinci_barAbs: 0.0234 });
    expect(r.value.kavitasyonIndeksi).toBeCloseTo(3.9766, 6);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("P1 5, P2 2,4 → σ = 4,9766/2,6 = 1,914 sınırda; P1 10, P2 2 → 1,247 uygunsuz", () => {
    const a = vanaKavitasyonIndeksi.compute({ girisBasinci_barAbs: 5, cikisBasinci_barAbs: 2.4, buharBasinci_barAbs: 0.0234 });
    expect(a.value.kavitasyonIndeksi).toBeCloseTo(1.9141, 4);
    expect(a.verdict?.status).toBe("sinirda");
    expect(vanaKavitasyonIndeksi.compute({ girisBasinci_barAbs: 10, cikisBasinci_barAbs: 2, buharBasinci_barAbs: 0.0234 }).verdict?.status).toBe("uygunsuz");
  });
  it("çıkış ≥ giriş reddedilir", () => {
    expect(vanaKavitasyonIndeksi.inputSchema.safeParse({ girisBasinci_barAbs: 3, cikisBasinci_barAbs: 3, buharBasinci_barAbs: 0.02 }).success).toBe(false);
  });
});
