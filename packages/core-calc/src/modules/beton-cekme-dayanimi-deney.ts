import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Betonun çekme dayanımı deney hesabı. Yarmada çekme (TS EN 12390-6): fct,sp = 2F/(π·L·d). Eğilmede çekme (TS EN 12390-5):
// 3 noktalı fcf = 3F·l/(2·d1·d2²), 4 noktalı (üçte bir noktalarda) fcf = F·l/(d1·d2²).
// Eurocode 2 §3.1.2(8): fctm ≈ 0,9·fct,sp; §3.1.8: fctm = fctm,fl/max(1,6 − h/1000; 1) (h mm).
export const betonCekmeDayanimiDeneyInputSchema = z.object({
  deneyTipi: z.enum(["yarma", "egilme3", "egilme4"]),
  kirilmaYuku_kN: z.number().positive(),
  olcu1_mm: z.number().positive(),
  olcu2_mm: z.number().positive(),
  aciklik_mm: z.number().min(0),
});
export type BetonCekmeDayanimiDeneyInput = z.infer<typeof betonCekmeDayanimiDeneyInputSchema>;
export interface BetonCekmeDayanimiDeneyOutput {
  cekmeDayanimi_MPa: number;
}

const STD = "TS EN 12390-6 (yarmada çekme), TS EN 12390-5 (eğilmede çekme); fctm dönüşümü TS EN 1992-1-1 §3.1.2 ve §3.1.8";

function compute(i: BetonCekmeDayanimiDeneyInput): CalcResult<BetonCekmeDayanimiDeneyOutput> {
  const F = i.kirilmaYuku_kN * 1000;
  if (i.deneyTipi === "yarma") {
    // olcu1 = silindir/küp boyu L, olcu2 = çap veya kenar d
    const fct = (2 * F) / (Math.PI * i.olcu1_mm * i.olcu2_mm);
    return {
      value: { cekmeDayanimi_MPa: fct },
      intermediates: { fctm_yaklasik_MPa: 0.9 * fct },
      standardsUsed: [STD],
    };
  }
  // olcu1 = d1 (genişlik), olcu2 = d2 (yükseklik h), aciklik = l
  const k = i.deneyTipi === "egilme3" ? 1.5 : 1;
  const fcf = (k * F * i.aciklik_mm) / (i.olcu1_mm * i.olcu2_mm ** 2);
  const katsayi = Math.max(1.6 - i.olcu2_mm / 1000, 1);
  return {
    value: { cekmeDayanimi_MPa: fcf },
    intermediates: { fctm_h_duzeltmeli_MPa: fcf / katsayi, h_katsayisi: katsayi },
    standardsUsed: [STD],
  };
}

export const betonCekmeDayanimiDeney: CalcModule<BetonCekmeDayanimiDeneyInput, BetonCekmeDayanimiDeneyOutput> = {
  id: "beton-cekme-dayanimi-deney",
  title: "Beton Çekme Dayanımı Deney Hesabı (Yarma / Eğilme)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: betonCekmeDayanimiDeneyInputSchema,
  compute,
};
