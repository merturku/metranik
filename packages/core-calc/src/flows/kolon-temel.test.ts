import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { kolonTemelAkisi as akis } from "./kolon-temel";

type S = { sonuc: { value: Record<string, number>; verdict?: { status: string } } };

describe("Kolon–temel akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    const g = 0.05 * 22 + 0.02 * 27 + 0.15 * 25 + 0.015 * 20; // 5,69
    expect(v(0).value.oluYuk_kNm2).toBeCloseTo(g, 9);
    const qd = 1.4 * g + 1.6 * 2;
    const N = 5 * 25 * qd + 25 * 8 + 60;
    expect(v(1).value.eksenelYuk_kN).toBeCloseTo(N, 6);
    expect(v(2).value.gerekliKesitAlani_cm2).toBeCloseTo((N * 1000) / (0.4 * 25) / 100, 6);
    expect(v(3).value.maksimumGerilme_qmax_kPa).toBeCloseTo(N / 9 + 80 / (3 * 9 / 6), 6);
    expect(v(3).verdict?.status).toBe("uygun");
  });
  it("küçük temel uygunsuz verir", () => {
    const d = akisVarsayilanlari(akis);
    d["temel"] = { ...d["temel"], temelUzunlugu_L_m: 1.5, temelGenisligi_B_m: 1.5 };
    const s = akisCalistir(akis, d);
    expect((s[3] as unknown as S).sonuc.verdict?.status).toBe("uygunsuz");
  });
  it("negatif kat sayısı sonrasını bekletir", () => {
    const d = akisVarsayilanlari(akis);
    d["kolon-yuk"] = { ...d["kolon-yuk"], katSayisi: 0 };
    const s = akisCalistir(akis, d);
    expect(s[1]?.durum).toBe("hata");
    expect(s.slice(2).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
