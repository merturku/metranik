import { describe, it, expect } from "vitest";
import { sigortaSecicilikKontrolu } from "./sigorta-secicilik-kontrolu";

const g = { inUst_A: 63, inAlt_A: 25, oranSiniri: 1.6, ustOnArkI2t_A2s: 30000, altToplamI2t_A2s: 5000 };

describe("Sigorta seçicilik kontrolü", () => {
  it("63/25 = 2,52 ≥ 1,6 ve I²t uygun → uygun", () => {
    const r = sigortaSecicilikKontrolu.compute(g);
    expect(r.value.akimOrani).toBeCloseTo(2.52, 9);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("32/25 = 1,28 < 1,6 ama I²t uygun → sınırda", () => {
    expect(sigortaSecicilikKontrolu.compute({ ...g, inUst_A: 32 }).verdict?.status).toBe("sinirda");
  });
  it("oran tam sınırda (40/25 = 1,6) sağlanır; ikisi de başarısızsa uygunsuz", () => {
    expect(sigortaSecicilikKontrolu.compute({ ...g, inUst_A: 40 }).intermediates.oranKosulu).toBe("sağlanıyor");
    expect(sigortaSecicilikKontrolu.compute({ ...g, inUst_A: 32, ustOnArkI2t_A2s: 1000 }).verdict?.status).toBe("uygunsuz");
  });
});
