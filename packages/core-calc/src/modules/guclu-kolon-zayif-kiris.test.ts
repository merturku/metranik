import { describe, it, expect } from "vitest";
import { gucluKolonZayifKiris } from "./guclu-kolon-zayif-kiris";

describe("Güçlü kolon – zayıf kiriş", () => {
  it("kolon 300+280, kiriş 200+150: oran 580/350 = 1,657 ≥ 1,2 uygun", () => {
    const r = gucluKolonZayifKiris.compute({ MraKolonUst_kNm: 300, MraKolonAlt_kNm: 280, MriKiris1_kNm: 200, MriKiris2_kNm: 150, beta: 1.2 });
    expect(r.value.oran).toBeCloseTo(1.6571, 4);
    expect(r.intermediates.gerekliKolon_kNm as number).toBeCloseTo(420, 9);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("tam sınır oran = 1,2 uygun; altı uygunsuz", () => {
    expect(gucluKolonZayifKiris.compute({ MraKolonUst_kNm: 60, MraKolonAlt_kNm: 60, MriKiris1_kNm: 50, MriKiris2_kNm: 50, beta: 1.2 }).verdict?.status).toBe("uygun");
    expect(gucluKolonZayifKiris.compute({ MraKolonUst_kNm: 100, MraKolonAlt_kNm: 100, MriKiris1_kNm: 200, MriKiris2_kNm: 0, beta: 1.2 }).verdict?.status).toBe("uygunsuz");
  });
});
