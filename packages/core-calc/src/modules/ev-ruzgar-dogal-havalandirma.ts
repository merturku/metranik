import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Rüzgâr etkisiyle doğal (çapraz) havalandırma: Q = Cv·Aeff·U (ASHRAE Fundamentals Böl. 16).
// Seri iki açıklık: Aeff = A1·A2/√(A1² + A2²). Cv: karşılıklı (rüzgâra dik) açıklıklarda 0,5–0,6 (orta 0,55),
// çapraz/eğik rüzgârda 0,25–0,35 (orta 0,30). Rüzgâr etkisi baca etkisinden ayrı ele alınır (bkz. Baca Etkisi modülü).
export const evRuzgarDogalHavalandirmaInputSchema = z.object({
  ruzgar_ms: z.number().positive(),
  acik1_m2: z.number().positive(),
  acik2_m2: z.number().positive(),
  yon: z.enum(["dik", "capraz"]),
  hacim_m3: z.number().positive(),
});
export type EvRuzgarDogalHavalandirmaInput = z.infer<typeof evRuzgarDogalHavalandirmaInputSchema>;
export interface EvRuzgarDogalHavalandirmaOutput {
  Q_m3s: number;
}

const STD = "ASHRAE Fundamentals Böl. 16 (rüzgâr etkili doğal havalandırma Q = Cv·A·U)";

function compute(i: EvRuzgarDogalHavalandirmaInput): CalcResult<EvRuzgarDogalHavalandirmaOutput> {
  const cv = i.yon === "dik" ? 0.55 : 0.3;
  const aeff = (i.acik1_m2 * i.acik2_m2) / Math.sqrt(i.acik1_m2 ** 2 + i.acik2_m2 ** 2);
  const q = cv * aeff * i.ruzgar_ms;
  const ach = (q * 3600) / i.hacim_m3;
  return {
    value: { Q_m3s: q },
    intermediates: { Cv: cv, A_etkin_m2: aeff, debi_m3h: q * 3600, hava_degisim_ACH: ach },
    standardsUsed: [STD],
  };
}

export const evRuzgarDogalHavalandirma: CalcModule<EvRuzgarDogalHavalandirmaInput, EvRuzgarDogalHavalandirmaOutput> = {
  id: "ev-ruzgar-dogal-havalandirma",
  title: "Rüzgârla Doğal (Çapraz) Havalandırma Debisi",
  discipline: "ev",
  standards: [STD],
  inputSchema: evRuzgarDogalHavalandirmaInputSchema,
  compute,
};
