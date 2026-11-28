import { describe, it, expect } from "vitest";
import { gunesKollektoruVerimEgrisi } from "./gunes-kollektoru-verim-egrisi";

const g = { eta0: 0.8, a1_W_m2K: 4, a2_W_m2K2: 0.01, ortalamaAkiskanSicakligi_C: 60, ortamSicakligi_C: 20, isinim_W_m2: 800 };

describe("Kollektör verim eğrisi", () => {
  it("ΔT = 40 K, G = 800: η = 0,8 − 0,2 − 0,02 = 0,58", () => {
    const r = gunesKollektoruVerimEgrisi.compute(g);
    expect(r.value.verim).toBeCloseTo(0.58, 10);
    expect(r.intermediates.faydali_isi_W_m2 as number).toBeCloseTo(464, 8);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("ΔT = 0'da η = η0; durgunluk ΔT'sinde η = 0", () => {
    expect(gunesKollektoruVerimEgrisi.compute({ ...g, ortalamaAkiskanSicakligi_C: 20 }).value.verim).toBeCloseTo(0.8, 10);
    const x = gunesKollektoruVerimEgrisi.compute(g).intermediates.durgunluk_sicaklik_farki_K as number;
    const r = gunesKollektoruVerimEgrisi.compute({ ...g, ortalamaAkiskanSicakligi_C: 20 + x });
    expect(r.intermediates.ham_verim as number).toBeCloseTo(0, 8);
  });
  it("η < 0 → verim 0 ve uygunsuz", () => {
    const r = gunesKollektoruVerimEgrisi.compute({ ...g, ortalamaAkiskanSicakligi_C: 200 });
    expect(r.value.verim).toBe(0);
    expect(r.verdict?.status).toBe("uygunsuz");
  });
});
