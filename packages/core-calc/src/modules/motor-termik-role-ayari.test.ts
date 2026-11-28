import { describe, it, expect } from "vitest";
import { motorTermikRoleAyari } from "./motor-termik-role-ayari";

const g = { motorGucu_kW: 11, hatGerilimi_V: 400, verim: 0.9, cosPhi: 0.85, yolVerme: "dogrudan" as const, ayarKatsayisi: 1, roleMin_A: 17, roleMax_A: 25 };

describe("Motor termik röle ayarı", () => {
  it("11 kW, 400 V, η 0,9, cosφ 0,85 → In = 20,75 A", () => {
    const r = motorTermikRoleAyari.compute(g);
    const In = 11000 / (Math.sqrt(3) * 400 * 0.9 * 0.85);
    expect(r.intermediates.motor_anma_akimi_A as number).toBeCloseTo(In, 9);
    expect(r.value.ayarAkimi_A).toBeCloseTo(20.75, 2);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("yıldız-üçgende ayar In/√3; aralık dışı uygunsuz; uç bölge sınırda", () => {
    const yd = motorTermikRoleAyari.compute({ ...g, yolVerme: "yildiz-ucgen", roleMin_A: 9, roleMax_A: 14 });
    expect(yd.value.ayarAkimi_A).toBeCloseTo(20.75 / Math.sqrt(3), 2);
    expect(yd.verdict?.status).toBe("uygun");
    expect(motorTermikRoleAyari.compute({ ...g, yolVerme: "yildiz-ucgen" }).verdict?.status).toBe("uygunsuz");
    expect(motorTermikRoleAyari.compute({ ...g, roleMin_A: 20, roleMax_A: 32 }).verdict?.status).toBe("sinirda");
  });
});
