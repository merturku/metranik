import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// SPT düzeltmeleri: N60 = N·(ER/60)·CB·CS·CR (Skempton 1986; Seed vd.), (N1)60 = CN·N60,
// CN = min(1,7; √(Pa/σ'v)) (Liao-Whitman 1986), temiz kum bağıl sıkılığı Dr ≈ 100·√((N1)60/60) (Skempton 1986).
export const sptDuzeltmesiBagilSikilikInputSchema = z.object({
  N_olculen: z.number().min(0),
  enerjiOrani_yuzde: z.number().min(30).max(100),
  CB: z.number().positive(),
  CS: z.number().positive(),
  CR: z.number().positive(),
  efektifDusey_kPa: z.number().positive(),
});
export type SptDuzeltmesiBagilSikilikInput = z.infer<typeof sptDuzeltmesiBagilSikilikInputSchema>;
export interface SptDuzeltmesiBagilSikilikOutput {
  N1_60: number;
}

const STD = "Skempton (1986); Liao & Whitman (1986); Youd vd. (2001) NCEER";
const PA = 100; // kPa

function compute(input: SptDuzeltmesiBagilSikilikInput): CalcResult<SptDuzeltmesiBagilSikilikOutput> {
  const n60 = input.N_olculen * (input.enerjiOrani_yuzde / 60) * input.CB * input.CS * input.CR;
  const cn = Math.min(1.7, Math.sqrt(PA / input.efektifDusey_kPa));
  const n160 = cn * n60;
  const dr = Math.min(100, 100 * Math.sqrt(n160 / 60));
  const sinif = dr < 15 ? "çok gevşek" : dr < 35 ? "gevşek" : dr < 65 ? "orta sıkı" : dr < 85 ? "sıkı" : "çok sıkı";
  return {
    value: { N1_60: n160 },
    intermediates: { N60: n60, CN: cn, bagil_sikilik_Dr_yuzde: dr, sikilik_sinifi: sinif },
    standardsUsed: [STD],
  };
}

export const sptDuzeltmesiBagilSikilik: CalcModule<SptDuzeltmesiBagilSikilikInput, SptDuzeltmesiBagilSikilikOutput> = {
  id: "spt-duzeltmesi-bagil-sikilik",
  title: "SPT Düzeltmeleri (N60, (N1)60) ve Bağıl Sıkılık",
  discipline: "insaat",
  standards: [STD],
  inputSchema: sptDuzeltmesiBagilSikilikInputSchema,
  compute,
};
