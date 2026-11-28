import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Konut toplam havalandırma debisi (ASHRAE 62.2-2016): Qtot = 0,15·Afloor + 3,5·(Nyatak + 1)  [L/s].
// Etkin infiltrasyon kredisi düşülerek mekanik fan debisi: Qfan = max(0, Qtot − Qinf).
export const evKonutHavalandirmaAshrae622InputSchema = z.object({
  zeminAlani_m2: z.number().positive(),
  yatakOdasiSayisi: z.number().int().min(0).max(10),
  infiltrasyonKredisi_L_s: z.number().min(0),
  hacim_m3: z.number().positive(),
});
export type EvKonutHavalandirmaAshrae622Input = z.infer<typeof evKonutHavalandirmaAshrae622InputSchema>;
export interface EvKonutHavalandirmaAshrae622Output {
  fanDebisi_L_s: number;
}

const STD = "ASHRAE 62.2-2016 (konutlarda havalandırma); sürümden teyit edin";

function compute(input: EvKonutHavalandirmaAshrae622Input): CalcResult<EvKonutHavalandirmaAshrae622Output> {
  const qTop = 0.15 * input.zeminAlani_m2 + 3.5 * (input.yatakOdasiSayisi + 1);
  const qFan = Math.max(0, qTop - input.infiltrasyonKredisi_L_s);
  return {
    value: { fanDebisi_L_s: qFan },
    intermediates: {
      toplam_gerekli_L_s: qTop,
      fan_debisi_m3_h: qFan * 3.6,
      hava_degisim_sayisi_1_h: (qTop * 3.6) / input.hacim_m3,
      mutfak_aralikli_egzoz_L_s: 50,
      banyo_aralikli_egzoz_L_s: 25,
    },
    standardsUsed: [STD],
  };
}

export const evKonutHavalandirmaAshrae622: CalcModule<EvKonutHavalandirmaAshrae622Input, EvKonutHavalandirmaAshrae622Output> = {
  id: "ev-konut-havalandirma-ashrae622",
  title: "Konut Genel Havalandırma Debisi (ASHRAE 62.2)",
  discipline: "ev",
  standards: [STD],
  inputSchema: evKonutHavalandirmaAshrae622InputSchema,
  compute,
};
