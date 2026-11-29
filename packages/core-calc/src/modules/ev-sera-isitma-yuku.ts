import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Sera ısıtma yükü: Q = [U·A·(1 − r) + 0,34·n·V]·(Ti − Te), r gece perdesi/ısı ekranı ile kaplama kaybı azalması.
// 0,34 Wh/(m³·K) = ρ·cp hava. Zemin ve rüzgâr etkisi basitleştirilmiştir.
export const evSeraIsitmaYukuInputSchema = z.object({
  kaplamaAlani_m2: z.number().positive(),
  kaplamaU_Wm2K: z.number().positive(),
  seraHacmi_m3: z.number().positive(),
  havaDegisimi_1h: z.number().min(0),
  perdeAzalmasi_oran: z.number().min(0).max(0.8),
  icSicaklik_C: z.number(),
  disSicaklik_C: z.number(),
  zeminAlani_m2: z.number().positive(),
});
export type EvSeraIsitmaYukuInput = z.infer<typeof evSeraIsitmaYukuInputSchema>;
export interface EvSeraIsitmaYukuOutput {
  isitmaYuku_kW: number;
}

const STD = "Kararlı hal iletim + hava değişimi yaklaşımı (EN 13031-1 seraların tasarımı yaklaşımı; ayrıntılar teyit edilmelidir)";

function compute(i: EvSeraIsitmaYukuInput): CalcResult<EvSeraIsitmaYukuOutput> {
  const dT = Math.max(0, i.icSicaklik_C - i.disSicaklik_C);
  const iletim = i.kaplamaU_Wm2K * i.kaplamaAlani_m2 * (1 - i.perdeAzalmasi_oran);
  const havaH = 0.34 * i.havaDegisimi_1h * i.seraHacmi_m3;
  const q = (iletim + havaH) * dT;
  return {
    value: { isitmaYuku_kW: q / 1000 },
    intermediates: { iletimKatsayisi_WK: iletim, havaDegisimiKatsayisi_WK: havaH, deltaT_K: dT, birimAlanYuku_Wm2: q / i.zeminAlani_m2 },
    standardsUsed: [STD],
  };
}

export const evSeraIsitmaYuku: CalcModule<EvSeraIsitmaYukuInput, EvSeraIsitmaYukuOutput> = {
  id: "ev-sera-isitma-yuku",
  title: "Sera Isıtma Yükü",
  discipline: "ev",
  standards: [STD],
  inputSchema: evSeraIsitmaYukuInputSchema,
  compute,
};
