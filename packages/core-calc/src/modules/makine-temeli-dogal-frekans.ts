import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Makine temeli düşey doğal frekansı: Kz = 4·G·r0/(1 − ν) (rijit dairesel temel, Richart/Gazetas), r0 = √(A/π);
// fn = (1/2π)·√(Kz/m).  Frekans oranı r = f_işletme/fn: 0,7–1,3 arası rezonans bölgesi (pratik).
export const makineTemeliDogalFrekansInputSchema = z.object({
  kayma_modulu_MPa: z.number().positive(),
  poisson: z.number().min(0).max(0.5),
  temelAlani_m2: z.number().positive(),
  toplamKutle_ton: z.number().positive(),
  isletmeDevri_dev_dk: z.number().positive(),
});
export type MakineTemeliDogalFrekansInput = z.infer<typeof makineTemeliDogalFrekansInputSchema>;
export interface MakineTemeliDogalFrekansOutput {
  dogalFrekans_Hz: number;
}

const STD = "Richart, Hall & Woods (1970); Gazetas (1991) – rijit dairesel temel statik rijitliği";

function compute(input: MakineTemeliDogalFrekansInput): CalcResult<MakineTemeliDogalFrekansOutput> {
  const G = input.kayma_modulu_MPa * 1000; // kPa
  const r0 = Math.sqrt(input.temelAlani_m2 / Math.PI);
  const kz = (4 * G * r0) / (1 - input.poisson); // kN/m
  const fn = Math.sqrt(kz / input.toplamKutle_ton) / (2 * Math.PI); // (kN/m)/t = 1/s²
  const fop = input.isletmeDevri_dev_dk / 60;
  const oran = fop / fn;
  return {
    value: { dogalFrekans_Hz: fn },
    intermediates: { esdeger_yaricap_m: r0, duseyRijitlik_kN_m: kz, isletme_frekansi_Hz: fop, frekans_orani: oran },
    standardsUsed: [STD],
    verdict: oran >= 0.7 && oran <= 1.3
      ? { status: "uygunsuz", note: "İşletme frekansı doğal frekansa çok yakın (rezonans bölgesi 0,7–1,3)." }
      : (oran > 0.5 && oran < 0.7) || (oran > 1.3 && oran < 1.5)
        ? { status: "sinirda", note: "Rezonans bölgesine yakın; dinamik analiz ve sönüm kontrolü önerilir." }
        : { status: "uygun", note: "Frekanslar yeterince ayrık (pratik ön kontrol)." },
  };
}

export const makineTemeliDogalFrekans: CalcModule<MakineTemeliDogalFrekansInput, MakineTemeliDogalFrekansOutput> = {
  id: "makine-temeli-dogal-frekans",
  title: "Makine Temeli Doğal Frekansı ve Rezonans Kontrolü",
  discipline: "insaat",
  standards: [STD],
  inputSchema: makineTemeliDogalFrekansInputSchema,
  compute,
};
