import { describe, it, expect } from "vitest";
import { trafoKademeAyari } from "./trafo-kademe-ayari";

const base = { UprimAnma_V: 20000, UsecAnma_V: 400, kademeAdimi_pct: 2.5, kmaks: 2, hedefSec_V: 400, tolerans_pct: 2 };

describe("Trafo kademe ayarı", () => {
  it("primer 20800 V: k = +2 → 400·20800/(20000·1,05) = 396,19 V", () => {
    const r = trafoKademeAyari.compute({ ...base, Uprim_V: 20800 });
    expect(r.value.kademe).toBe(2);
    expect(r.intermediates.Usec_secilen_V as number).toBeCloseTo(396.19, 2);
    expect(r.intermediates.Usec_kademe0_V as number).toBeCloseTo(416, 9);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("primer anma gerilimindeyse kademe 0", () => {
    expect(trafoKademeAyari.compute({ ...base, Uprim_V: 20000 }).value.kademe).toBe(0);
  });
  it("aralık yetersizse uygunsuz (kmaks = 1, primer 22000 V)", () => {
    const r = trafoKademeAyari.compute({ ...base, kmaks: 1, Uprim_V: 22000 });
    expect(r.value.kademe).toBe(1);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
});
