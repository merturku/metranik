import { describe, it, expect } from "vitest";
import { gomuluBoruIsiKaybi } from "./gomulu-boru-isi-kaybi";

const g = { toprakIletkenligi_W_mK: 1.2, boruDisCapi_m: 0.1, merkezDerinligi_m: 1, boruYuzeySicakligi_C: 80, zeminSicakligi_C: 10, boruUzunlugu_m: 50 };

describe("Gömülü boru ısı kaybı", () => {
  it("q' = 2π·1,2·70/ln(40) = 143,1 W/m; 50 m → 7 154 W", () => {
    const r = gomuluBoruIsiKaybi.compute(g);
    const q = (2 * Math.PI * 1.2 * 70) / Math.log(40);
    expect(r.intermediates.birim_boy_kayip_W_m as number).toBeCloseTo(q, 8);
    expect(r.value.toplamIsiKaybi_W).toBeCloseTo(q * 50, 6);
    expect(r.value.toplamIsiKaybi_W).toBeCloseTo(7154, -1);
  });
  it("daha derin gömme kaybı azaltır; z < D reddedilir", () => {
    const sig = gomuluBoruIsiKaybi.compute({ ...g, merkezDerinligi_m: 2 }).value.toplamIsiKaybi_W;
    expect(sig).toBeLessThan(gomuluBoruIsiKaybi.compute(g).value.toplamIsiKaybi_W);
    expect(gomuluBoruIsiKaybi.inputSchema.safeParse({ ...g, merkezDerinligi_m: 0.05 }).success).toBe(false);
  });
});
