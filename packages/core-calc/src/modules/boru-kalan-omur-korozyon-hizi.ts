import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Boru/basınçlı hat kalan ömrü (API 570 §7.1): CR = (t_önceki − t_güncel)/Δyıl;  RL = (t_güncel − t_gerekli)/CR.
// Muayene aralığı ≤ min(RL/2; 10 yıl) (API 570 Tablo 6-1 mantığı; yerel mevzuattan teyit edin).
export const boruKalanOmurKorozyonHiziInputSchema = z.object({
  oncekiKalinlik_mm: z.number().positive(),
  guncelKalinlik_mm: z.number().positive(),
  olcumAraligi_yil: z.number().positive(),
  gerekliMinKalinlik_mm: z.number().min(0),
}).refine((v) => v.guncelKalinlik_mm <= v.oncekiKalinlik_mm, { message: "Güncel kalınlık önceki ölçümden büyük olamaz" });
export type BoruKalanOmurKorozyonHiziInput = z.infer<typeof boruKalanOmurKorozyonHiziInputSchema>;
export interface BoruKalanOmurKorozyonHiziOutput {
  kalanOmur_yil: number | null;
}

const STD = "API 570 §7.1 (korozyon hızı ve kalan ömür); ASME B31.3 min. kalınlık";

function compute(input: BoruKalanOmurKorozyonHiziInput): CalcResult<BoruKalanOmurKorozyonHiziOutput> {
  const cr = (input.oncekiKalinlik_mm - input.guncelKalinlik_mm) / input.olcumAraligi_yil;
  const marj = input.guncelKalinlik_mm - input.gerekliMinKalinlik_mm;
  if (marj <= 0) {
    return {
      value: { kalanOmur_yil: 0 },
      intermediates: { korozyon_hizi_mm_yil: cr, kalinlik_marji_mm: marj },
      standardsUsed: [STD],
      verdict: { status: "uygunsuz", note: "Güncel kalınlık gerekli minimum kalınlığın altında; onarım/değişim gerekir." },
    };
  }
  if (cr === 0) {
    return {
      value: { kalanOmur_yil: null },
      intermediates: { korozyon_hizi_mm_yil: 0, kalinlik_marji_mm: marj },
      standardsUsed: [STD],
      verdict: { status: "uygun", note: "Ölçülebilir korozyon yok; kalan ömür tanımsız (sınırsız). Periyodik muayeneye devam edin." },
    };
  }
  const rl = marj / cr;
  const aralik = Math.min(rl / 2, 10);
  return {
    value: { kalanOmur_yil: rl },
    intermediates: { korozyon_hizi_mm_yil: cr, kalinlik_marji_mm: marj, azami_muayene_araligi_yil: aralik },
    standardsUsed: [STD],
    verdict: rl < 4
      ? { status: "sinirda", note: "Kalan ömür 4 yıldan kısa; onarım/değişim planlayın ve muayene aralığını kısaltın." }
      : { status: "uygun", note: `Muayene aralığı en çok ${aralik.toFixed(1)} yıl.` },
  };
}

export const boruKalanOmurKorozyonHizi: CalcModule<BoruKalanOmurKorozyonHiziInput, BoruKalanOmurKorozyonHiziOutput> = {
  id: "boru-kalan-omur-korozyon-hizi",
  title: "Boru Korozyon Hızı ve Kalan Ömür",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: boruKalanOmurKorozyonHiziInputSchema,
  compute,
};
