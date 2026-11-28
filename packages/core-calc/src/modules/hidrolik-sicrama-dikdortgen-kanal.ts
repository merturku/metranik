import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Dikdörtgen kanalda hidrolik sıçrama (Bélanger denklemi, momentum korunumu): Chow, Open-Channel Hydraulics.
// y2 = (y1/2)(√(1 + 8Fr1²) − 1);  ΔE = (y2 − y1)³ / (4·y1·y2);  Lj ≈ 6,9(y2 − y1).
export const hidrolikSicramaDikdortgenKanalInputSchema = z.object({
  debi_m3_s: z.number().positive(),
  kanalGenisligi_m: z.number().positive(),
  sicrama_oncesi_derinlik_m: z.number().positive(),
});
export type HidrolikSicramaDikdortgenKanalInput = z.infer<typeof hidrolikSicramaDikdortgenKanalInputSchema>;
export interface HidrolikSicramaDikdortgenKanalOutput {
  sicrama_sonrasi_derinlik_m: number | null;
}

const STD = "Bélanger denklemi (momentum korunumu), Chow – Open-Channel Hydraulics";
const G = 9.81;

function compute(input: HidrolikSicramaDikdortgenKanalInput): CalcResult<HidrolikSicramaDikdortgenKanalOutput> {
  const q = input.debi_m3_s / input.kanalGenisligi_m;
  const y1 = input.sicrama_oncesi_derinlik_m;
  const v1 = q / y1;
  const fr1 = v1 / Math.sqrt(G * y1);
  const yc = (q * q / G) ** (1 / 3);
  if (fr1 <= 1) {
    return {
      value: { sicrama_sonrasi_derinlik_m: null },
      intermediates: { birim_debi_m2_s: q, hiz_m_s: v1, Fr1: fr1, kritik_derinlik_m: yc },
      standardsUsed: [STD],
      verdict: { status: "uygunsuz", note: "Fr1 ≤ 1: akış nehirsel (alt kritik); hidrolik sıçrama oluşmaz." },
    };
  }
  const y2 = (y1 / 2) * (Math.sqrt(1 + 8 * fr1 * fr1) - 1);
  const dE = (y2 - y1) ** 3 / (4 * y1 * y2);
  const E1 = y1 + v1 * v1 / (2 * G);
  const v2 = q / y2;
  const tur = fr1 < 1.7 ? "dalgalı sıçrama" : fr1 < 2.5 ? "zayıf sıçrama" : fr1 < 4.5 ? "salınımlı sıçrama" : fr1 < 9 ? "kararlı sıçrama" : "güçlü sıçrama";
  return {
    value: { sicrama_sonrasi_derinlik_m: y2 },
    intermediates: {
      birim_debi_m2_s: q,
      hiz_oncesi_m_s: v1,
      Fr1: fr1,
      kritik_derinlik_m: yc,
      hiz_sonrasi_m_s: v2,
      Fr2: v2 / Math.sqrt(G * y2),
      enerji_kaybi_m: dE,
      enerji_kaybi_orani: dE / E1,
      sicrama_boyu_m: 6.9 * (y2 - y1),
      sicrama_turu: tur,
    },
    standardsUsed: [STD],
  };
}

export const hidrolikSicramaDikdortgenKanal: CalcModule<HidrolikSicramaDikdortgenKanalInput, HidrolikSicramaDikdortgenKanalOutput> = {
  id: "hidrolik-sicrama-dikdortgen-kanal",
  title: "Hidrolik Sıçrama (Dikdörtgen Kanal)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: hidrolikSicramaDikdortgenKanalInputSchema,
  compute,
};
