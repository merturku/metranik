import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { gesGeriOdemeAkisi as akis } from "./ges-geri-odeme";

type S = { sonuc: { value: Record<string, number | null> } };

describe("Konut GES geri ödeme akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    const kwp = 12 / (4.5 * 0.75);
    expect(v(0).value.gerekliGuc_kWp).toBeCloseTo(kwp, 9);
    const uretim = kwp * 4.5 * 0.75 * 365; // = 12·365 = 4380 kWh
    expect(v(1).value.yillikUretim_kWh).toBeCloseTo(uretim, 6);
    expect(uretim).toBeCloseTo(4380, 6);
    expect(v(2).value.geriOdemeSuresi_yil).toBeCloseTo((kwp * 30000) / (uretim * 4), 9);
  });
  it("tüketim sıfırsa ilk adım hata verir ve sonrası bekler", () => {
    const d = akisVarsayilanlari(akis);
    d["kapasite"] = { ...d["kapasite"], gunlukTuketim_kWh: 0 };
    const s = akisCalistir(akis, d);
    expect(s[0]?.durum).toBe("hata");
    expect(s.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
