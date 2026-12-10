import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { sprinklerSistemiAkisi as akis } from "./sprinkler-sistemi";

type S = { sonuc: { value: Record<string, number | null>; intermediates: Record<string, number | string> } };

describe("Sprinkler sistemi akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    // n = ⌈139/12⌉ = 12; q = max(6,1·12 = 73,2; 80√0,5 = 56,57) = 73,2; Q = 12·73,2 + 950 = 1828,4 L/dk
    const Q = 12 * 73.2 + 950;
    expect(v(0).intermediates.toplam_debi_Ldk).toBeCloseTo(Q, 6);
    expect(v(0).value.depoHacmi_m3).toBeCloseTo((Q * 60) / 1000, 6);
    // Hazen-Williams: 6,05e5·Q^1,85/(C^1,85·d^4,87)·L
    const hw = ((6.05e5 * Q ** 1.85) / (120 ** 1.85 * 150 ** 4.87)) * 100;
    expect(v(1).value.toplamSurtunmeKaybi_bar).toBeCloseTo(hw, 8);
    // Gerekli = (73,2/80)² + hw + 0,0980665·12 + 0,2 + 0,5
    const P = (73.2 / 80) ** 2 + hw + 0.0980665 * 12 + 0.2 + 0.5;
    expect(v(2).value.gerekliBasinc_bar).toBeCloseTo(P, 8);
  });
  it("mevcut basınç yetersizse son adım uygunsuz verdict verir", () => {
    const d = akisVarsayilanlari(akis);
    d["kaynak"] = { ...d["kaynak"], mevcutBasinc_bar: 1 };
    const s = akisCalistir(akis, d);
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const son = s[2] as unknown as { sonuc: { verdict?: { status: string } } };
    expect(son.sonuc.verdict?.status).toBe("uygunsuz");
  });
  it("tasarım alanı sıfırsa ilk adımda hata verir", () => {
    const d = akisVarsayilanlari(akis);
    d["debi"] = { ...d["debi"], tasarimAlani_m2: 0 };
    const s = akisCalistir(akis, d);
    expect(s[0]?.durum).toBe("hata");
    expect(s.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
