import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Havuz örtüsü: örtülü saatlerde buharlaşma ısı kaybı azalır. E = q·A·h·gün·azalma/1000 (kWh);
// tasarruf edilen buharlaşma suyu m = E·3,6·10⁶/hfg (hfg ≈ 2,43 MJ/kg).
export const evHavuzOrtusuTasarrufuInputSchema = z.object({
  yuzeyAlani_m2: z.number().positive(),
  buharlasmaIsiKaybi_Wm2: z.number().positive(),
  ortuSuresi_saatGun: z.number().min(0).max(24),
  kullanimGunu: z.number().min(1).max(366),
  ortuEtkinligi: z.number().min(0).max(1),
  isitmaVerimi: z.number().gt(0).max(1),
  enerjiFiyati_TLkWh: z.number().min(0),
  ortuMaliyeti_TL: z.number().min(0),
});
export type EvHavuzOrtusuTasarrufuInput = z.infer<typeof evHavuzOrtusuTasarrufuInputSchema>;
export interface EvHavuzOrtusuTasarrufuOutput {
  yillikEnerjiTasarrufu_kWh: number;
}

const STD = "Enerji dengesi (buharlaşma gizli ısısı); ASHRAE HVAC Applications (Natatoriums) kapak etkisi – q değeri kullanıcı girdisi";
const HFG = 2.43e6; // J/kg, ~28–30 °C su

function compute(input: EvHavuzOrtusuTasarrufuInput): CalcResult<EvHavuzOrtusuTasarrufuOutput> {
  const E = (input.buharlasmaIsiKaybi_Wm2 * input.yuzeyAlani_m2 * input.ortuSuresi_saatGun * input.kullanimGunu * input.ortuEtkinligi) / 1000;
  const yakit = E / input.isitmaVerimi;
  const su = (E * 3.6e6) / HFG / 1000; // m³
  const para = yakit * input.enerjiFiyati_TLkWh;
  const geriOdeme = para > 0 ? input.ortuMaliyeti_TL / para : null;
  return {
    value: { yillikEnerjiTasarrufu_kWh: E },
    intermediates: {
      yakit_tasarrufu_kWh: yakit,
      tasarruf_edilen_su_m3: su,
      yillik_para_tasarrufu_TL: para,
      geri_odeme_yil: geriOdeme ?? "—",
    },
    standardsUsed: [STD],
  };
}

export const evHavuzOrtusuTasarrufu: CalcModule<EvHavuzOrtusuTasarrufuInput, EvHavuzOrtusuTasarrufuOutput> = {
  id: "ev-havuz-ortusu-tasarrufu",
  title: "Havuz Örtüsü Enerji ve Su Tasarrufu",
  discipline: "ev",
  standards: [STD],
  inputSchema: evHavuzOrtusuTasarrufuInputSchema,
  compute,
};
