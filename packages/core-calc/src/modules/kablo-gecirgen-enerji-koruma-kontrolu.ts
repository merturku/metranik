import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kısa devre koruma kontrolü: koruma cihazının geçirgen enerjisi I²t ≤ k²S² (IEC 60364-4-43 §434.5.2).
// k katsayısı iletken/yalıtım malzemesine bağlıdır (Tablo 43A; örn. Cu/PVC 115, Cu/XLPE 143); kullanıcı girdisi.
export const kabloGecirgenEnerjiKorumaKontroluInputSchema = z.object({
  k: z.number().positive(),
  kesit_mm2: z.number().positive(),
  gecirgenEnerji_A2s: z.number().min(0),
});
export type KabloGecirgenEnerjiKorumaKontroluInput = z.infer<typeof kabloGecirgenEnerjiKorumaKontroluInputSchema>;
export interface KabloGecirgenEnerjiKorumaKontroluOutput {
  kabloDayanimi_A2s: number;
}

const STD = "IEC 60364-4-43 §434.5.2 (I²t ≤ k²S²)";

function compute(input: KabloGecirgenEnerjiKorumaKontroluInput): CalcResult<KabloGecirgenEnerjiKorumaKontroluOutput> {
  const dayanim = input.k ** 2 * input.kesit_mm2 ** 2;
  const oran = input.gecirgenEnerji_A2s / dayanim;
  return {
    value: { kabloDayanimi_A2s: dayanim },
    intermediates: {
      kullanim_orani: oran,
      azami_gecirgen_enerji_A2s: dayanim,
      esdeger_1s_akim_kA: (input.k * input.kesit_mm2) / 1000,
      minimum_kesit_mm2: Math.sqrt(input.gecirgenEnerji_A2s) / input.k,
    },
    standardsUsed: [STD],
    verdict: oran <= 0.9
      ? { status: "uygun", note: "Cihazın geçirgen enerjisi kablonun termik dayanımının altında." }
      : oran <= 1
        ? { status: "sinirda", note: "Kullanım oranı %90'ın üzerinde; marj az." }
        : { status: "uygunsuz", note: "I²t kablo dayanımını aşıyor; kesiti büyütün veya daha sınırlayıcı cihaz seçin." },
  };
}

export const kabloGecirgenEnerjiKorumaKontrolu: CalcModule<KabloGecirgenEnerjiKorumaKontroluInput, KabloGecirgenEnerjiKorumaKontroluOutput> = {
  id: "kablo-gecirgen-enerji-koruma-kontrolu",
  title: "Kablo Koruma Kontrolü (Geçirgen Enerji I²t)",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: kabloGecirgenEnerjiKorumaKontroluInputSchema,
  compute,
};
