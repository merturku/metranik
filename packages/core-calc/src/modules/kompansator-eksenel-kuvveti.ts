import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Körüklü genleşme kompansatörünün ankraj/kılavuz noktalarına ilettiği eksenel kuvvet:
// F = P·A_eff (basınç itme kuvveti) + k·δ (körüğün yay direnci). A_eff = π/4·D_eff² (üretici verisi).
export const kompansatorEksenelKuvvetiInputSchema = z.object({
  basinc_bar: z.number().positive(),
  Deff_mm: z.number().positive(),
  yayKatsayisi_Nmm: z.number().nonnegative(),
  genlesme_mm: z.number().nonnegative(),
});
export type KompansatorEksenelKuvvetiInput = z.infer<typeof kompansatorEksenelKuvvetiInputSchema>;
export interface KompansatorEksenelKuvvetiOutput {
  F_kN: number;
}

const STD = "EJMA / TS EN 14917 (körüklü genleşme kompansatörleri): basınç itme kuvveti F = P·A_eff";

function compute(i: KompansatorEksenelKuvvetiInput): CalcResult<KompansatorEksenelKuvvetiOutput> {
  const aEff_mm2 = (Math.PI / 4) * i.Deff_mm ** 2;
  const p_MPa = i.basinc_bar / 10; // 1 bar = 0,1 N/mm²
  const fBasinc_N = p_MPa * aEff_mm2;
  const fYay_N = i.yayKatsayisi_Nmm * i.genlesme_mm;
  return {
    value: { F_kN: (fBasinc_N + fYay_N) / 1000 },
    intermediates: {
      Aeff_cm2: aEff_mm2 / 100,
      basincItme_kN: fBasinc_N / 1000,
      yayKuvveti_kN: fYay_N / 1000,
    },
    standardsUsed: [STD],
  };
}

export const kompansatorEksenelKuvveti: CalcModule<KompansatorEksenelKuvvetiInput, KompansatorEksenelKuvvetiOutput> = {
  id: "kompansator-eksenel-kuvveti",
  title: "Kompansatör (Genleşme Körüğü) Eksenel Kuvveti",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: kompansatorEksenelKuvvetiInputSchema,
  compute,
};
