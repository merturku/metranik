import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// PV string sigortası (IEC 62548 yaklaşımı): ters akım Irev = (n − 1)·Isc. Irev > modülün azami seri sigorta değerini (Irm)
// aşıyorsa string koruması gerekir; sigorta anma akımı 1,5·Isc ≤ In ≤ min(2,4·Isc; Irm).
export const pvStringSigortaSecimiInputSchema = z.object({
  modulIsc_A: z.number().positive(),
  paralelStringSayisi: z.number().int().min(1).max(100),
  modulAzamiSeriSigorta_A: z.number().positive(),
});
export type PvStringSigortaSecimiInput = z.infer<typeof pvStringSigortaSecimiInputSchema>;
export interface PvStringSigortaSecimiOutput {
  sigortaAnma_A: number | null;
}

const STD = "IEC 62548 (PV dizileri tasarım gereksinimleri); katsayılar (1,5 / 2,4) ve gPV serisi standart/üretici verisinden teyit edilmelidir";
// gPV sigorta tercihli anma akımları (IEC 60269-6)
const SERI_A = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 25, 30, 32, 40, 50, 63];

function compute(i: PvStringSigortaSecimiInput): CalcResult<PvStringSigortaSecimiOutput> {
  const irev = (i.paralelStringSayisi - 1) * i.modulIsc_A;
  const korumaGerekli = irev > i.modulAzamiSeriSigorta_A + 1e-9;
  const iMin = 1.5 * i.modulIsc_A;
  const iMaks = Math.min(2.4 * i.modulIsc_A, i.modulAzamiSeriSigorta_A);
  const secilen = SERI_A.find((a) => a >= iMin - 1e-9) ?? null;
  const uygun = secilen !== null && secilen <= iMaks + 1e-9;
  return {
    value: { sigortaAnma_A: secilen },
    intermediates: {
      tersAkim_A: irev,
      korumaGerekli: korumaGerekli ? "evet" : "hayır",
      altSinir_A: iMin,
      ustSinir_A: iMaks,
    },
    standardsUsed: [STD],
    verdict: !uygun
      ? { status: "uygunsuz", note: "Seçilen standart sigorta üst sınırı aşıyor (veya seri yetersiz); modülün azami seri sigorta değeri 1,5·Isc'den küçük olamaz." }
      : korumaGerekli
        ? { status: "uygun", note: "Ters akım modül sınırını aşıyor: her string'e sigorta gerekli; seçilen değer 1,5·Isc ile üst sınır arasında." }
        : { status: "uygun", note: "Ters akım modül sınırının altında: string sigortası zorunlu değil (isteğe bağlı); seçilen değer önerilen aralıkta." },
  };
}

export const pvStringSigortaSecimi: CalcModule<PvStringSigortaSecimiInput, PvStringSigortaSecimiOutput> = {
  id: "pv-string-sigorta-secimi",
  title: "PV String Sigortası Seçimi",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: pvStringSigortaSecimiInputSchema,
  compute,
};
