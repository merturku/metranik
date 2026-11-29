import { describe, it, expect } from "vitest";
import { boruYalitimiGeriOdeme } from "./boru-yalitimi-geri-odeme";

const g = { boruDisCapi_mm: 60.3, yalitimKalinligi_mm: 30, yalitimLambda_WmK: 0.04, yuzeyTasinimKatsayisi_Wm2K: 10, akiskanSicakligi_C: 80, ortamSicakligi_C: 20, boruUzunlugu_m: 100, yillikSaat_h: 5000, yakitBirimFiyati_TLkWh: 1.5, kazanVerimi: 0.9, yalitimYatirimi_TLm: 600 };

describe("Boru yalıtımı geri ödeme", () => {
  it("ΔT 60 K: çıplak 113,66 W/m, yalıtımlı 19,92 W/m", () => {
    const r = boruYalitimiGeriOdeme.compute(g);
    expect(r.intermediates.ciplakKayip_Wm as number).toBeCloseTo(113.6628, 3);
    expect(r.intermediates.yalitimliKayip_Wm as number).toBeCloseTo(19.9161, 3);
  });
  it("geri ödeme = 60000 / ((93,7467·100·5000/1000/0,9)·1,5) ≈ 0,768 yıl", () => {
    const r = boruYalitimiGeriOdeme.compute(g);
    expect(r.value.geriOdemeSuresi_yil).toBeCloseTo(60000 / ((93.74668 * 100 * 5) / 0.9 * 1.5), 3);
    expect(r.value.geriOdemeSuresi_yil as number).toBeCloseTo(0.768, 2);
  });
  it("akışkan ortamla aynı sıcaklıkta tasarruf yok → null", () => {
    expect(boruYalitimiGeriOdeme.compute({ ...g, akiskanSicakligi_C: 20 }).value.geriOdemeSuresi_yil).toBeNull();
  });
});
