import { describe, it, expect } from "vitest";
import { hidrolikSicramaDikdortgenKanal } from "./hidrolik-sicrama-dikdortgen-kanal";

const g = { debi_m3_s: 8, kanalGenisligi_m: 2, sicrama_oncesi_derinlik_m: 0.5 };
const G = 9.81;

describe("Hidrolik Sıçrama (dikdörtgen)", () => {
  it("v1 = 8 m/s, Fr1 = 8/√(9,81·0,5); y2 ve momentum (özgül kuvvet) eşitliği", () => {
    const r = hidrolikSicramaDikdortgenKanal.compute(g);
    expect(r.intermediates.Fr1 as number).toBeCloseTo(8 / Math.sqrt(G * 0.5), 10);
    const y2 = r.value.sicrama_sonrasi_derinlik_m as number;
    const q = 4;
    const M1 = 0.5 ** 2 / 2 + q * q / (G * 0.5);
    const M2 = y2 ** 2 / 2 + q * q / (G * y2);
    expect(M2).toBeCloseTo(M1, 8);
    expect(y2).toBeCloseTo(2.316, 2);
  });
  it("enerji kaybı = E1 − E2 (bağımsız hesap)", () => {
    const r = hidrolikSicramaDikdortgenKanal.compute(g);
    const y2 = r.value.sicrama_sonrasi_derinlik_m as number;
    const E1 = 0.5 + 8 ** 2 / (2 * G);
    const E2 = y2 + (4 / y2) ** 2 / (2 * G);
    expect(r.intermediates.enerji_kaybi_m as number).toBeCloseTo(E1 - E2, 8);
  });
  it("Fr1 ≤ 1 → sıçrama yok, null + uygunsuz", () => {
    const r = hidrolikSicramaDikdortgenKanal.compute({ ...g, sicrama_oncesi_derinlik_m: 2 });
    expect(r.value.sicrama_sonrasi_derinlik_m).toBeNull();
    expect(r.verdict?.status).toBe("uygunsuz");
  });
});
