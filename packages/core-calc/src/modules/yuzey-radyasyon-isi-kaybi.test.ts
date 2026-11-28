import { describe, it, expect } from "vitest";
import { yuzeyRadyasyonIsiKaybi } from "./yuzey-radyasyon-isi-kaybi";

const g = { yayicilik: 0.9, alan_m2: 2, yuzeySicakligi_C: 100, cevreSicakligi_C: 20, tasinimKatsayisi_W_m2K: 8 };

describe("Yüzey ışınım kaybı", () => {
  it("Q_rad = 0,9·σ·2·(373,15⁴ − 293,15⁴)", () => {
    const r = yuzeyRadyasyonIsiKaybi.compute(g);
    const beklenen = 0.9 * 5.670374e-8 * 2 * (373.15 ** 4 - 293.15 ** 4);
    expect(r.intermediates.isinimla_kayip_W as number).toBeCloseTo(beklenen, 6);
    expect(r.intermediates.tasinimla_kayip_W as number).toBeCloseTo(8 * 2 * 80, 8);
    expect(r.value.toplamIsiKaybi_W).toBeCloseTo(beklenen + 1280, 6);
  });
  it("h_rad·A·ΔT = Q_rad (doğrusallaştırma özdeşliği); ΔT = 0'da kayıp 0", () => {
    const r = yuzeyRadyasyonIsiKaybi.compute(g);
    expect((r.intermediates.h_isinim_W_m2K as number) * 2 * 80).toBeCloseTo(r.intermediates.isinimla_kayip_W as number, 6);
    expect(yuzeyRadyasyonIsiKaybi.compute({ ...g, yuzeySicakligi_C: 20 }).value.toplamIsiKaybi_W).toBeCloseTo(0, 8);
  });
});
