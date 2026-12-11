import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { betonarmeKirisAkisi as akis } from "./betonarme-kiris";

type S = { sonuc: { value: Record<string, number | null>; intermediates: Record<string, number | string>; verdict?: { status: string } } };

describe("Betonarme kiriş akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    // M = 45·6²/8 = 202,5 kNm
    expect(v(0).value.Mmaks_kNm).toBeCloseTo(202.5, 9);
    // As: K = fyd²/(1,7 fcd b); As = (fyd d − √((fyd d)² − 4K Md))/(2K)
    const fcd = 30 / 1.5, fyd = 420 / 1.15;
    const K = (fyd * fyd) / (1.7 * fcd * 300);
    const As = (fyd * 550 - Math.sqrt((fyd * 550) ** 2 - 4 * K * 202.5e6)) / (2 * K);
    expect(v(1).intermediates.hesaplanan_As_mm2).toBeCloseTo(As, 6);
    expect(v(1).value.gerekliAs_mm2).toBeCloseTo(As, 6); // As > As,min
    // ρmin = 0,3·fctd/fywd, fctd = 0,35√30/1,5
    const roMin = (0.3 * ((0.35 * Math.sqrt(30)) / 1.5)) / (420 / 1.15);
    expect(v(2).value.roMin).toBeCloseTo(roMin, 10);
    const Asw = 2 * ((Math.PI * 64) / 4);
    expect(v(2).intermediates.s_maks_mm).toBeCloseTo(Asw / (roMin * 300), 6);
    // δ = 5wL⁴/(384EI): I = 300·600³/12 mm⁴
    const I = (300 * 600 ** 3) / 12 / 1e12;
    const delta = ((5 * 31000 * 6 ** 4) / (384 * 32e9 * I)) * 1000;
    expect(v(3).value.sehim_mm).toBeCloseTo(delta, 6);
    expect(v(3).verdict?.status).toBe("uygun");
  });
  it("kesit çok küçükse eğilme donatısı adımı uygunsuz verir", () => {
    const d = akisVarsayilanlari(akis);
    d["donati"] = { ...d["donati"], faydaliYukseklik_d_mm: 150 };
    const s = akisCalistir(akis, d);
    expect((s[1] as unknown as S).sonuc.verdict?.status).toBe("uygunsuz");
  });
  it("açıklık sıfırsa ilk adımda hata verir", () => {
    const d = akisVarsayilanlari(akis);
    d["tesir"] = { ...d["tesir"], aciklik_m: 0 };
    const s = akisCalistir(akis, d);
    expect(s[0]?.durum).toBe("hata");
    expect(s.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
