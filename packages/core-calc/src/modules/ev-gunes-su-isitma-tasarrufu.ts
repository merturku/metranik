import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Güneşli sıcak su sistemi: Qsol = A·H·η·(1 − kayıp);  güneş payı f = min(1, Qsol/Qihtiyaç);
// yedek yakıt tasarrufu = f·Qihtiyaç/ηyedek.
export const evGunesSuIsitmaTasarrufuInputSchema = z.object({
  kollektorAlani_m2: z.number().positive(),
  yillikIsinim_kWh_m2: z.number().positive(),
  ortalamaVerim: z.number().min(0.1).max(0.9),
  sistemKaybi: z.number().min(0).max(0.9),
  yillikSicakSuIhtiyaci_kWh: z.number().positive(),
  yedekIsiticiVerimi: z.number().min(0.3).max(1),
  yakitFiyati_TL_kWh: z.number().min(0),
  yatirim_TL: z.number().min(0),
});
export type EvGunesSuIsitmaTasarrufuInput = z.infer<typeof evGunesSuIsitmaTasarrufuInputSchema>;
export interface EvGunesSuIsitmaTasarrufuOutput {
  gunesPayi: number;
}

const STD = "Enerji dengesi (standart yok); verim için ISO 9806 test raporu";

function compute(input: EvGunesSuIsitmaTasarrufuInput): CalcResult<EvGunesSuIsitmaTasarrufuOutput> {
  const qSol = input.kollektorAlani_m2 * input.yillikIsinim_kWh_m2 * input.ortalamaVerim * (1 - input.sistemKaybi);
  const f = Math.min(1, qSol / input.yillikSicakSuIhtiyaci_kWh);
  const karsilanan = f * input.yillikSicakSuIhtiyaci_kWh;
  const yakitTas = karsilanan / input.yedekIsiticiVerimi;
  const tl = yakitTas * input.yakitFiyati_TL_kWh;
  const geriOdeme = tl > 0 ? input.yatirim_TL / tl : null;
  return {
    value: { gunesPayi: f },
    intermediates: {
      yillik_gunes_enerjisi_kWh: qSol,
      karsilanan_isi_kWh: karsilanan,
      fazla_uretim_kWh: Math.max(0, qSol - input.yillikSicakSuIhtiyaci_kWh),
      yakit_tasarrufu_kWh: yakitTas,
      yillik_tasarruf_TL: tl,
      geri_odeme_yil: geriOdeme === null ? "—" : geriOdeme,
    },
    standardsUsed: [STD],
    verdict: f > 0.85 && qSol > input.yillikSicakSuIhtiyaci_kWh * 1.2
      ? { status: "sinirda", note: "Kollektör alanı ihtiyacın çok üstünde; yaz aylarında aşırı ısınma/boşa üretim riski." }
      : { status: "uygun", note: "Güneş payı hesaplandı." },
  };
}

export const evGunesSuIsitmaTasarrufu: CalcModule<EvGunesSuIsitmaTasarrufuInput, EvGunesSuIsitmaTasarrufuOutput> = {
  id: "ev-gunes-su-isitma-tasarrufu",
  title: "Güneşli Sıcak Su Sistemi Güneş Payı ve Tasarruf",
  discipline: "ev",
  standards: [STD],
  inputSchema: evGunesSuIsitmaTasarrufuInputSchema,
  compute,
};
