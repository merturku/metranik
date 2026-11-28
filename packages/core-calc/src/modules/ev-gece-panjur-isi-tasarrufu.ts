import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Gece kapatılan panjur/kepenk/perde ile pencere ısı kaybı tasarrufu: U' = 1/(1/U + ΔR),
// Tasarruf = A·(U − U')·DG·h/1000 (kWh/yıl; DG derece-gün, h kapalı kalma saati/gün).
export const evGecePanjurIsiTasarrufuInputSchema = z.object({
  pencereAlani_m2: z.number().positive(),
  mevcutU_W_m2K: z.number().positive(),
  ekDirenc_m2K_W: z.number().min(0),
  kapaliSaat_gun: z.number().min(0).max(24),
  dereceGun_Kgun: z.number().min(0),
  enerjiFiyati_TL_kWh: z.number().min(0),
  yatirim_TL: z.number().min(0),
});
export type EvGecePanjurIsiTasarrufuInput = z.infer<typeof evGecePanjurIsiTasarrufuInputSchema>;
export interface EvGecePanjurIsiTasarrufuOutput {
  yillikTasarruf_kWh: number;
}

const STD = "TS 825 / TS EN ISO 6946 direnç toplamı (seri katmanlar)";

function compute(input: EvGecePanjurIsiTasarrufuInput): CalcResult<EvGecePanjurIsiTasarrufuOutput> {
  const uYeni = 1 / (1 / input.mevcutU_W_m2K + input.ekDirenc_m2K_W);
  const dU = input.mevcutU_W_m2K - uYeni;
  const tasarruf = (input.pencereAlani_m2 * dU * input.dereceGun_Kgun * input.kapaliSaat_gun) / 1000;
  const tl = tasarruf * input.enerjiFiyati_TL_kWh;
  return {
    value: { yillikTasarruf_kWh: tasarruf },
    intermediates: {
      gece_U_W_m2K: uYeni,
      U_iyilesmesi_orani: dU / input.mevcutU_W_m2K,
      yillik_tasarruf_TL: tl,
      geri_odeme_yil: tl > 0 ? input.yatirim_TL / tl : "—",
    },
    standardsUsed: [STD],
  };
}

export const evGecePanjurIsiTasarrufu: CalcModule<EvGecePanjurIsiTasarrufuInput, EvGecePanjurIsiTasarrufuOutput> = {
  id: "ev-gece-panjur-isi-tasarrufu",
  title: "Gece Panjur/Perde ile Pencere Isı Kaybı Tasarrufu",
  discipline: "ev",
  standards: [STD],
  inputSchema: evGecePanjurIsiTasarrufuInputSchema,
  compute,
};
