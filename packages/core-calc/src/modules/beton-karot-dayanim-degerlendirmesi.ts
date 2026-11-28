import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Yerinde beton dayanımı değerlendirmesi (karot): karakteristik yerinde dayanım
// fck,is = min(fm − k ; fmin + 4); n ≥ 15: k = 1,48·s (s ≥ 2,0 MPa); 3 ≤ n < 15: k = 7 (3–6), 6 (7–9), 5 (10–14).
// Kabul koşulu: fck,is ≥ 0,85·fck.
export const betonKarotDayanimDegerlendirmesiInputSchema = z.object({
  numuneSayisi: z.number().int().min(3),
  ortalamaDayanim_MPa: z.number().positive(),
  enKucukDayanim_MPa: z.number().positive(),
  standartSapma_MPa: z.number().min(0),
  tasarimFck_MPa: z.number().positive(),
}).refine((v) => v.enKucukDayanim_MPa <= v.ortalamaDayanim_MPa, { message: "En küçük değer ortalamadan büyük olamaz" });
export type BetonKarotDayanimDegerlendirmesiInput = z.infer<typeof betonKarotDayanimDegerlendirmesiInputSchema>;
export interface BetonKarotDayanimDegerlendirmesiOutput {
  fckIs_MPa: number;
}

const STD = "TS EN 13791 (yerinde basınç dayanımı değerlendirmesi, yaklaşım A/B); k katsayılarını güncel sürümden teyit edin";

function compute(input: BetonKarotDayanimDegerlendirmesiInput): CalcResult<BetonKarotDayanimDegerlendirmesiOutput> {
  const n = input.numuneSayisi;
  const k = n >= 15 ? 1.48 * Math.max(input.standartSapma_MPa, 2.0) : n >= 10 ? 5 : n >= 7 ? 6 : 7;
  const a = input.ortalamaDayanim_MPa - k;
  const b = input.enKucukDayanim_MPa + 4;
  const fckIs = Math.min(a, b);
  const gerekli = 0.85 * input.tasarimFck_MPa;
  return {
    value: { fckIs_MPa: fckIs },
    intermediates: {
      k_katsayisi: k,
      ortalama_eksi_k_MPa: a,
      en_kucuk_arti_4_MPa: b,
      gerekli_0_85_fck_MPa: gerekli,
      esdeger_kup_fck_MPa: fckIs / 0.85,
    },
    standardsUsed: [STD],
    verdict:
      fckIs >= gerekli
        ? { status: "uygun", note: "Yerinde karakteristik dayanım 0,85·fck koşulunu sağlıyor." }
        : { status: "uygunsuz", note: "Yerinde dayanım 0,85·fck altında; ek numune veya yapısal güvenlik değerlendirmesi gerekir." },
  };
}

export const betonKarotDayanimDegerlendirmesi: CalcModule<BetonKarotDayanimDegerlendirmesiInput, BetonKarotDayanimDegerlendirmesiOutput> = {
  id: "beton-karot-dayanim-degerlendirmesi",
  title: "Karot ile Yerinde Beton Dayanımı Değerlendirmesi",
  discipline: "insaat",
  standards: [STD],
  inputSchema: betonKarotDayanimDegerlendirmesiInputSchema,
  compute,
};
