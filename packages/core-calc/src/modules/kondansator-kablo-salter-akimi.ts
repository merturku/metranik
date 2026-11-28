import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kondansatör kolu kablo/şalter akımı: In = Qc/(√3·U);  Ides = k·In, k = 1,3 (harmonik aşırı akım) × 1,1 (gerilim) = 1,43 (IEC 60831-1).
// Kapasitans toleransı (+%10'a kadar) k'ya girdi olarak katılabilir (k = 1,57 tutucu).
export const kondansatorKabloSalterAkimiInputSchema = z.object({
  guc_kvar: z.number().positive(),
  hatGerilimi_V: z.number().positive(),
  asiriAkimCarpani: z.number().min(1).max(2),
});
export type KondansatorKabloSalterAkimiInput = z.infer<typeof kondansatorKabloSalterAkimiInputSchema>;
export interface KondansatorKabloSalterAkimiOutput {
  tasarimAkimi_A: number;
}

const STD = "IEC 60831-1 §20 / IEC 60364-5-55 (kondansatör kolu 1,3·In)";

function compute(input: KondansatorKabloSalterAkimiInput): CalcResult<KondansatorKabloSalterAkimiOutput> {
  const inom = (input.guc_kvar * 1000) / (Math.sqrt(3) * input.hatGerilimi_V);
  const tasarim = inom * input.asiriAkimCarpani;
  return {
    value: { tasarimAkimi_A: tasarim },
    intermediates: {
      anma_akimi_A: inom,
      asiri_akim_carpani: input.asiriAkimCarpani,
      sigorta_kesici_en_az_A: tasarim,
      kablo_akim_kapasitesi_en_az_A: tasarim,
    },
    standardsUsed: [STD],
  };
}

export const kondansatorKabloSalterAkimi: CalcModule<KondansatorKabloSalterAkimiInput, KondansatorKabloSalterAkimiOutput> = {
  id: "kondansator-kablo-salter-akimi",
  title: "Kondansatör Kolu Kablo ve Şalter Tasarım Akımı",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: kondansatorKabloSalterAkimiInputSchema,
  compute,
};
