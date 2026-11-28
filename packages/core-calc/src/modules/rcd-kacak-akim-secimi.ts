import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// RCD (kaçak akım rölesi) anma farkı akımı seçimi.
// Devredeki cihazların toplam doğal kaçak akımı, istenmeyen açmayı önlemek için IΔn'nin ≤ %30'u tutulur (IEC 61008-1: açmama 0,5·IΔn; tasarım payı).
// TT/TN koruma: Ra·IΔn ≤ UL (IEC 60364-4-41 §411.5.3). IΔn serisi IEC 60755 / IEC 61008-1.
export const rcdKacakAkimSecimiInputSchema = z.object({
  toplamKacakAkim_mA: z.number().min(0),
  temasGerilimiSiniri_V: z.number().positive(),
  kacakAkimOrani: z.number().min(0.1).max(0.5),
});
export type RcdKacakAkimSecimiInput = z.infer<typeof rcdKacakAkimSecimiInputSchema>;
export interface RcdKacakAkimSecimiOutput {
  secilenIdn_mA: number | null;
}

const STD = "IEC 60364-4-41 §411.5; IEC 61008-1 / IEC 60755 (IΔn serisi)";
const SERI_mA = [10, 30, 100, 300, 500, 1000];

function compute(input: RcdKacakAkimSecimiInput): CalcResult<RcdKacakAkimSecimiOutput> {
  const gerekli = input.toplamKacakAkim_mA / input.kacakAkimOrani;
  const secilen = SERI_mA.find((i) => i >= gerekli - 1e-9) ?? null;
  if (secilen === null) {
    return {
      value: { secilenIdn_mA: null },
      intermediates: { gerekli_min_IDn_mA: gerekli },
      standardsUsed: [STD],
      verdict: { status: "uygunsuz", note: "Toplam kaçak akım 1000 mA serisini aşıyor; devreyi bölerek ayrı RCD'lerle besleyin." },
    };
  }
  const raMaks = input.temasGerilimiSiniri_V / (secilen / 1000);
  const kullanim = input.toplamKacakAkim_mA / secilen;
  return {
    value: { secilenIdn_mA: secilen },
    intermediates: {
      gerekli_min_IDn_mA: gerekli,
      kacak_akim_IDn_orani: kullanim,
      Ra_maks_ohm: raMaks,
    },
    standardsUsed: [STD],
    verdict: kullanim > 0.3
      ? { status: "sinirda", note: "Doğal kaçak akım IΔn'nin %30'unu aşıyor; istenmeyen açma riski var." }
      : { status: "uygun", note: `Topraklama direnci Ra ≤ ${raMaks.toFixed(1)} Ω olmalı (Ra·IΔn ≤ UL).` },
  };
}

export const rcdKacakAkimSecimi: CalcModule<RcdKacakAkimSecimiInput, RcdKacakAkimSecimiOutput> = {
  id: "rcd-kacak-akim-secimi",
  title: "RCD (Kaçak Akım Rölesi) Anma Akımı Seçimi",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: rcdKacakAkimSecimiInputSchema,
  compute,
};
