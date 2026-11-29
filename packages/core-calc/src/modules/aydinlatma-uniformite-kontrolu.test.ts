import { describe, it, expect } from "vitest";
import { aydinlatmaUniformiteKontrolu } from "./aydinlatma-uniformite-kontrolu";

const g = { eMin_lx: 420, eOrt_lx: 600, eMaks_lx: 750, gerekliEort_lx: 500, gerekliUo: 0.6 };

describe("Aydınlatma düzgünlüğü", () => {
  it("Uo = 420/600 = 0,70; Ud = 0,56; uygun", () => {
    const r = aydinlatmaUniformiteKontrolu.compute(g);
    expect(r.value.uniformite).toBeCloseTo(0.7, 9);
    expect(r.intermediates.Ud as number).toBeCloseTo(0.56, 9);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("Uo 0,55 (gereğin %91,7'si) → sınırda", () => {
    const r = aydinlatmaUniformiteKontrolu.compute({ ...g, eMin_lx: 330 });
    expect(r.value.uniformite).toBeCloseTo(0.55, 9);
    expect(r.verdict?.status).toBe("sinirda");
  });
  it("ortalama aydınlık %80 → uygunsuz; Emin > Eort reddedilir", () => {
    expect(aydinlatmaUniformiteKontrolu.compute({ ...g, gerekliEort_lx: 750 }).verdict?.status).toBe("uygunsuz");
    expect(aydinlatmaUniformiteKontrolu.inputSchema.safeParse({ ...g, eMin_lx: 700 }).success).toBe(false);
  });
});
