import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { kanalFanAkisi as akis } from "./kanal-fan";

type S = { sonuc: { value: Record<string, number | null>; intermediates: Record<string, number> } };

describe("Kanal–fan akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    // A = 2/8 = 0,25 m² → D = √(4A/π) = 0,5642 m
    const D = Math.sqrt((4 * 0.25) / Math.PI);
    expect(v(0).value.capD_mm).toBeCloseTo(D * 1000, 6);
    const pd = (1.2 * 64) / 2; // 38,4 Pa
    const dpS = 0.02 * (40 / D) * pd;
    const dpY = 2.5 * pd; // 96 Pa
    expect(v(1).value.basincKaybi_Pa).toBeCloseTo(dpS, 6);
    expect(v(2).value.yerelKayip_Pa).toBeCloseTo(dpY, 6);
    const P = (2 * (dpS + dpY)) / 0.65 / 1000;
    expect(v(3).value.guc_kW).toBeCloseTo(P, 6);
    // 1,15·P → serideki ilk standart güç
    const seri = [0.37, 0.55, 0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5];
    expect(v(4).value.secilenMotor_kW).toBe(seri.find((x) => x >= 1.15 * P - 1e-9));
  });
  it("hız sıfırsa ilk adımda hata verir ve sonrası bekler", () => {
    const d = akisVarsayilanlari(akis);
    d["kanal"] = { ...d["kanal"], hiz: 0 };
    const s = akisCalistir(akis, d);
    expect(s[0]?.durum).toBe("hata");
    expect(s.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
