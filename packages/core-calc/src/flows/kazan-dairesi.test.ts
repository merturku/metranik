import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { kazanDairesiAkisi as akis } from "./kazan-dairesi";

describe("Kazan dairesi akışı", () => {
  it("varsayılanlarla tüm adımlar tamamlanır ve değerler zincirlenir", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as { sonuc: { value: Record<string, number>; intermediates: Record<string, number> } }).sonuc;
    // 1200 m² × 65 W/m² (İstanbul, çift cam) = 78 kW
    expect(v(0).value.kW).toBeCloseTo(78, 6);
    // paylı ısıtma = 78 × 1,10 × 1,15 = 98,67 kW; kazan = +20 kW
    expect(v(1).intermediates.payli_isitma_yuku_kW).toBeCloseTo(98.67, 2);
    expect(v(1).value.kazanGucu_kW).toBeCloseTo(118.67, 2);
    // ṁ = 98,67/(4,186·20) = 1,1785 kg/s ≈ 4,243 m³/h
    expect(v(2).value.debi_m3h).toBeCloseTo((98.67 / (4.186 * 20)) * 3.6, 2);
    // pompa debisi adım 3, kayıp adım 4 ile aynı
    expect(v(4).value.debi_m3h).toBeCloseTo(v(2).value.debi_m3h, 9);
    expect(v(4).value.basmaYuksekligi_m).toBeCloseTo(v(3).intermediates.basincKaybi_Pa / (1000 * 9.81), 9);
  });
  it("Darcy kaybı elle: f·(L/D)·ρv²/2", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    const q = ((98.67 / (4.186 * 20)) * 1) / 1000;
    const hiz = q / (Math.PI * 0.05 ** 2 / 4);
    const pa = 0.025 * (100 / 0.05) * (1000 * hiz ** 2 / 2);
    const b = s[3] as { sonuc: { intermediates: Record<string, number> } };
    expect(b.sonuc.intermediates.basincKaybi_Pa / pa).toBeCloseTo(1, 3);
  });
  it("geçersiz bir adım sonrasını 'bekliyor' bırakır", () => {
    const d = akisVarsayilanlari(akis);
    d["tank"] = { ...d["tank"], ilkBasinc_bar: 5, sonBasinc_bar: 3 };
    const s = akisCalistir(akis, d);
    expect(s[5]?.durum).toBe("hata");
    d["isi-yuku"] = { ...d["isi-yuku"], alan: -5 };
    const s2 = akisCalistir(akis, d);
    expect(s2[0]?.durum).toBe("hata");
    expect(s2.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
  it("virgüllü ondalık girdiyi kabul eder", () => {
    const d = akisVarsayilanlari(akis);
    d["kazan"] = { ...d["kazan"], kazanVerimi: "0,9" };
    const s = akisCalistir(akis, d);
    expect(s[1]?.durum).toBe("tamam");
  });
});
