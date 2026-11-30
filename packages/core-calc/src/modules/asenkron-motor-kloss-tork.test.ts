import { describe, it, expect } from "vitest";
import { asenkronMotorKlossTork } from "./asenkron-motor-kloss-tork";

const base = { Tn_Nm: 100, sn: 0.04, lambda: 2.5 };

describe("Kloss moment–kayma", () => {
  it("anma kaymasında moment anma momentine eşittir (T(sn) = Tn)", () => {
    expect(asenkronMotorKlossTork.compute({ ...base, s: 0.04 }).value.T_Nm).toBeCloseTo(100, 6);
  });
  it("kritik kaymada moment Tmaks = λ·Tn; sk = sn(λ+√(λ²−1)) = 0,19165", () => {
    const sk = 0.04 * (2.5 + Math.sqrt(5.25));
    const r = asenkronMotorKlossTork.compute({ ...base, s: sk });
    expect(r.intermediates.sk as number).toBeCloseTo(0.19165, 4);
    expect(r.value.T_Nm).toBeCloseTo(250, 6);
  });
  it("kalkış (s = 1) momenti = 2Tmaks/(1/sk + sk)", () => {
    const r = asenkronMotorKlossTork.compute({ ...base, s: 1 });
    const sk = 0.04 * (2.5 + Math.sqrt(5.25));
    expect(r.value.T_Nm).toBeCloseTo((2 * 250) / (1 / sk + sk), 6);
    expect(r.value.T_Nm).toBeCloseTo(r.intermediates.Tkalkis_Nm as number, 9);
  });
  it("λ ≤ 1 Zod ile reddedilir", () => {
    expect(asenkronMotorKlossTork.inputSchema.safeParse({ ...base, lambda: 1, s: 0.1 }).success).toBe(false);
  });
});
