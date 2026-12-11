import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { kompanzasyonSistemiAkisi as akis } from "./kompanzasyon-sistemi";

type S = { sonuc: { value: Record<string, number | null>; intermediates: Record<string, number | string>; verdict?: { status: string } } };

describe("Kompanzasyon sistemi akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    const t1 = Math.tan(Math.acos(0.75));
    const t2 = Math.tan(Math.acos(0.97));
    const Qc = 400 * (t1 - t2);
    expect(v(0).value.gerekliQc_kvar).toBeCloseTo(Qc, 9);
    // Qc/12 ≈ 21,0 → standart kademe 25 kvar → kurulu 300 kvar
    expect(v(0).intermediates.secilen_standart_kademe_kvar).toBe(25);
    expect(v(0).intermediates.kurulu_guc_kvar).toBe(300);
    expect(v(1).value.rezonansHarmonikMertebesi_h).toBeCloseTo(Math.sqrt(16667 / 300), 9);
    expect(v(1).verdict?.status).toBe("uygun");
    const In = (300 * 1000) / (Math.sqrt(3) * 400);
    expect(v(2).intermediates.anma_akimi_A).toBeCloseTo(In, 9);
    expect(v(2).value.tasarimAkimi_A).toBeCloseTo(In * 1.43, 9);
  });
  it("rezonans riskli harmoniğe yakınsa uygunsuz verdict verir", () => {
    const d = akisVarsayilanlari(akis);
    d["rezonans"] = { ...d["rezonans"], riskliHarmonikMertebe_h: 7 };
    const s = akisCalistir(akis, d);
    // h ≈ 7,45 → fark %6,4 < %15
    expect((s[1] as unknown as S).sonuc.verdict?.status).toBe("uygunsuz");
  });
  it("hedef cosφ mevcuttan küçükse ilk adımda hata verir", () => {
    const d = akisVarsayilanlari(akis);
    d["banka"] = { ...d["banka"], hedefCosPhi: 0.7 };
    const s = akisCalistir(akis, d);
    expect(s[0]?.durum).toBe("hata");
    expect(s.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
