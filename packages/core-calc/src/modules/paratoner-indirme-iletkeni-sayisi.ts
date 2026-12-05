import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// İndirme iletkenleri arası tipik mesafe (TS EN 62305-3 Tablo 4): LPS sınıfı I 10 m, II 10 m, III 15 m, IV 20 m.
// Sayı n ≥ ⌈çevre/aralık⌉ ve en az 2. Değerler yerel baskıdan teyit edilmelidir.
export const paratonerIndirmeIletkeniSayisiInputSchema = z.object({
  cevre_m: z.number().positive(),
  sinif: z.enum(["I", "II", "III", "IV"]),
});
export type ParatonerIndirmeIletkeniSayisiInput = z.infer<typeof paratonerIndirmeIletkeniSayisiInputSchema>;
export interface ParatonerIndirmeIletkeniSayisiOutput {
  n: number;
}

const STD = "TS EN 62305-3 §5.3.3 ve Tablo 4 (indirme iletkenleri arası tipik mesafe)";
const ARALIK: Record<ParatonerIndirmeIletkeniSayisiInput["sinif"], number> = { I: 10, II: 10, III: 15, IV: 20 };

function compute(i: ParatonerIndirmeIletkeniSayisiInput): CalcResult<ParatonerIndirmeIletkeniSayisiOutput> {
  const aralik = ARALIK[i.sinif];
  const hesap = Math.ceil(i.cevre_m / aralik - 1e-9);
  const n = Math.max(2, hesap);
  return {
    value: { n },
    intermediates: { azami_aralik_m: aralik, hesaplanan_n: hesap, gerceklesen_aralik_m: i.cevre_m / n },
    standardsUsed: [STD],
  };
}

export const paratonerIndirmeIletkeniSayisi: CalcModule<ParatonerIndirmeIletkeniSayisiInput, ParatonerIndirmeIletkeniSayisiOutput> = {
  id: "paratoner-indirme-iletkeni-sayisi",
  title: "Paratoner İndirme İletkeni Sayısı",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: paratonerIndirmeIletkeniSayisiInputSchema,
  compute,
};
