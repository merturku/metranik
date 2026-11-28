import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Çatı arası (tavan arası) havalandırma açıklığı: net serbest alan = A_tavan/oran (1/150; buhar kesicili ve dengeli üst-alt açıklıkta 1/300).
// Brüt açıklık = net/serbest alan oranı (ızgara/kafes); IRC R806.2 pratiği, yerel yönetmelikten teyit edin.
export const evCatiArasiHavalandirmaAlaniInputSchema = z.object({
  catiArasiTabanAlani_m2: z.number().positive(),
  oranPayda: z.number().min(100).max(500),
  izgaraSerbestAlanOrani: z.number().min(0.2).max(1),
  birimIzgaraBrutAlani_m2: z.number().positive(),
});
export type EvCatiArasiHavalandirmaAlaniInput = z.infer<typeof evCatiArasiHavalandirmaAlaniInputSchema>;
export interface EvCatiArasiHavalandirmaAlaniOutput {
  netSerbestAlan_m2: number;
}

const STD = "IRC R806.2 (1/150 – 1/300 kuralı); yerel yönetmelikten teyit edin";

function compute(input: EvCatiArasiHavalandirmaAlaniInput): CalcResult<EvCatiArasiHavalandirmaAlaniOutput> {
  const net = input.catiArasiTabanAlani_m2 / input.oranPayda;
  const brut = net / input.izgaraSerbestAlanOrani;
  const adet = Math.ceil(brut / input.birimIzgaraBrutAlani_m2 - 1e-9);
  return {
    value: { netSerbestAlan_m2: net },
    intermediates: {
      brut_aciklik_m2: brut,
      toplam_izgara_adedi: adet,
      ust_bolge_en_az_m2: net * 0.5,
      alt_bolge_en_az_m2: net * 0.5,
      net_alan_cm2: net * 10000,
    },
    standardsUsed: [STD],
  };
}

export const evCatiArasiHavalandirmaAlani: CalcModule<EvCatiArasiHavalandirmaAlaniInput, EvCatiArasiHavalandirmaAlaniOutput> = {
  id: "ev-cati-arasi-havalandirma-alani",
  title: "Çatı Arası Havalandırma Açıklığı",
  discipline: "ev",
  standards: [STD],
  inputSchema: evCatiArasiHavalandirmaAlaniInputSchema,
  compute,
};
