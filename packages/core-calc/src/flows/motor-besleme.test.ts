import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { motorBeslemeAkisi as akis } from "./motor-besleme";

type S = { sonuc: { value: Record<string, number | null>; verdict?: { status: string } } };

describe("Motor besleme akışı", () => {
  it("varsayılanlarla tüm adımlar tamamlanır ve zincirlenir", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    // In = 30000 / (√3·400·0,92·0,86) = 54,73 A (elle)
    const In = 30000 / (Math.sqrt(3) * 400 * 0.92 * 0.86);
    expect(v(0).value.anmaAkimi_A).toBeCloseTo(In, 6);
    // S = √3·0,0175·80·In/8 = 16,58 mm² → 25 mm²
    const S_ = (Math.sqrt(3) * 0.0175 * 80 * In) / 8;
    expect(v(1).value.kesit_mm2).toBeCloseTo(S_, 6);
    expect(v(2).value.standartKesit_mm2).toBe(25);
    // 54,73 A → 63 A kesici
    expect(v(3).value.nominalAkim_A).toBe(63);
    // Ib ≤ In=63 ≤ Iz=90; I2 = 1,45·63 = 91,35 ≤ 130,5
    expect(v(4).value.I2_A).toBeCloseTo(91.35, 6);
    expect(v(4).verdict?.status).toBe("uygun");
    expect(v(5).value.kalkisAkimi_A).toBeCloseTo(7 * In, 6);
  });
  it("Iz kesici akımının altındaysa koordinasyon uygunsuz", () => {
    const d = akisVarsayilanlari(akis);
    d["koordinasyon"] = { ...d["koordinasyon"], kabloAkimTasima_A: 55 };
    const s = akisCalistir(akis, d);
    expect((s[4] as unknown as S).sonuc.verdict?.status).toBe("uygunsuz");
  });
  it("hatalı adım sonrasını bekletir", () => {
    const d = akisVarsayilanlari(akis);
    d["motor"] = { ...d["motor"], verim_yuzde: 120 };
    const s = akisCalistir(akis, d);
    expect(s[0]?.durum).toBe("hata");
    expect(s.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
