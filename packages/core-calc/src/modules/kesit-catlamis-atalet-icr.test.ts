import { describe, it, expect } from "vitest";
import { kesitCatlamisAtaletIcr as m } from "./kesit-catlamis-atalet-icr";

describe("Çatlamış kesit atalet momenti", () => {
  const girdi = { b_mm: 300, d_mm: 450, As_mm2: 1000, Es_MPa: 210000, Ec_MPa: 30000 };
  it("nötr eksen denge denklemini sağlar: b·x²/2 = n·As·(d − x)", () => {
    const r = m.compute(girdi);
    const x = r.intermediates.x_notr_eksen_mm as number;
    const n = r.intermediates.n_modular_oran as number;
    expect(n).toBeCloseTo(7, 9);
    expect((300 * x * x) / 2).toBeCloseTo(n * 1000 * (450 - x), 3);
    expect(x).toBeCloseTo(123.45, 1);
  });
  it("Icr, brüt atalet 300·h³/12 değerinden küçük ve pozitif", () => {
    const r = m.compute(girdi);
    expect(r.value.Icr_mm4).toBeGreaterThan(0);
    expect(r.value.Icr_mm4).toBeLessThan((300 * 500 ** 3) / 12);
  });
  it("Icr değeri elle: b·x³/3 + nAs(d−x)²", () => {
    const x = 123.4469;
    const el = (300 * x ** 3) / 3 + 7000 * (450 - x) ** 2;
    expect(m.compute(girdi).value.Icr_mm4 / el).toBeCloseTo(1, 4);
  });
});
