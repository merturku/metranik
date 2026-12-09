import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { yalitimGeriOdemeAkisi as akis } from "./yalitim-geri-odeme";

type S = { sonuc: { value: Record<string, number>; intermediates: Record<string, number> } };

describe("Mantolama geri ödeme akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    const U1 = 1 / (0.13 + 0.19 / 0.5 + 0.03 / 0.87 + 0.04);
    const U2 = 1 / (0.13 + 0.19 / 0.5 + 0.05 / 0.035 + 0.04);
    expect(v(0).value.isiGecirmeKatsayisi_U_Wm2K).toBeCloseTo(U1, 9);
    expect(v(1).value.isiGecirmeKatsayisi_U_Wm2K).toBeCloseTo(U2, 9);
    const hv = 1.2 * (1005 / 3600) * 0.6 * 2500;
    const E = (U: number) => ((U * 300 + hv) * 2400 * 24) / 1000;
    expect(v(2).value.yillikIhtiyac_kWh).toBeCloseTo(E(U1), 6);
    expect(v(3).value.yillikIhtiyac_kWh).toBeCloseTo(E(U2), 6);
    const azalma = (E(U1) - E(U2)) / 0.85;
    expect(v(4).value.geriOdemeSuresi_yil).toBeCloseTo(150000 / (azalma * 2), 6);
    expect(v(1).value.isiGecirmeKatsayisi_U_Wm2K).toBeLessThan(v(0).value.isiGecirmeKatsayisi_U_Wm2K);
  });
  it("yalıtım daha kötüyse (azalma ≤ 0) geri ödeme adımı hata verir", () => {
    const d = akisVarsayilanlari(akis);
    d["u-sonra"] = { ...d["u-sonra"], katman2Iletkenlik_k2_WmK: 5 };
    const s = akisCalistir(akis, d);
    expect(s[4]?.durum).toBe("hata");
  });
});
