import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kiriş kapasite tasarımı kesme kuvveti: Ve = Vdy ± β·(Mri + Mrj)/ln (uç moment kapasiteleri yönetmelikte
// pekleşme/dayanım fazlalığı katsayısı ile büyütülür; β = 1,4 varsayılan, yönetmelikten teyit edilmelidir).
export const kapasiteTasarimiKesmeKuvvetiInputSchema = z.object({
  Mri_kNm: z.number().positive(),
  Mrj_kNm: z.number().positive(),
  ln_m: z.number().positive(),
  Vdy_kN: z.number().nonnegative(),
  beta: z.number().positive(),
});
export type KapasiteTasarimiKesmeKuvvetiInput = z.infer<typeof kapasiteTasarimiKesmeKuvvetiInputSchema>;
export interface KapasiteTasarimiKesmeKuvvetiOutput {
  Ve_kN: number;
}

const STD = "TBDY 2018 §7.4.5 (kiriş kapasite tasarımı kesme kuvveti; madde no ve β değerini yönetmelikten teyit edin)";

function compute(i: KapasiteTasarimiKesmeKuvvetiInput): CalcResult<KapasiteTasarimiKesmeKuvvetiOutput> {
  const vMoment = (i.beta * (i.Mri_kNm + i.Mrj_kNm)) / i.ln_m;
  const vBuyuk = i.Vdy_kN + vMoment;
  const vKucuk = i.Vdy_kN - vMoment;
  return {
    value: { Ve_kN: Math.max(Math.abs(vBuyuk), Math.abs(vKucuk)) },
    intermediates: {
      momentKaynakliKesme_kN: vMoment,
      Ve_bir_yon_kN: vBuyuk,
      Ve_ters_yon_kN: vKucuk,
      isaretDegisimi: vKucuk < 0 ? "evet" : "hayır",
    },
    standardsUsed: [STD],
  };
}

export const kapasiteTasarimiKesmeKuvveti: CalcModule<KapasiteTasarimiKesmeKuvvetiInput, KapasiteTasarimiKesmeKuvvetiOutput> = {
  id: "kapasite-tasarimi-kesme-kuvveti",
  title: "Kiriş Kapasite Tasarımı Kesme Kuvveti (Ve)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: kapasiteTasarimiKesmeKuvvetiInputSchema,
  compute,
};
