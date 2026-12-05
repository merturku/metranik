import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Çatlamış dikdörtgen kesit, tek donatılı: b·x²/2 = n·As·(d − x), Icr = b·x³/3 + n·As·(d − x)², n = Es/Ec.
// Branson Etkin Atalet Momenti modülünün Icr girdisini üretir (klasik transformed-section / elastik kesit teorisi).
export const kesitCatlamisAtaletIcrInputSchema = z.object({
  b_mm: z.number().positive(),
  d_mm: z.number().positive(),
  As_mm2: z.number().positive(),
  Es_MPa: z.number().positive(),
  Ec_MPa: z.number().positive(),
});
export type KesitCatlamisAtaletIcrInput = z.infer<typeof kesitCatlamisAtaletIcrInputSchema>;
export interface KesitCatlamisAtaletIcrOutput {
  Icr_mm4: number;
}

const STD = "Elastik çatlamış (dönüştürülmüş) kesit teorisi; TS EN 1992-1-1 §7.4.3 sehim hesabı girdisi";

function compute(i: KesitCatlamisAtaletIcrInput): CalcResult<KesitCatlamisAtaletIcrOutput> {
  const n = i.Es_MPa / i.Ec_MPa;
  const nAs = n * i.As_mm2;
  const x = (-nAs + Math.sqrt(nAs * nAs + 2 * i.b_mm * nAs * i.d_mm)) / i.b_mm;
  const icr = (i.b_mm * x ** 3) / 3 + nAs * (i.d_mm - x) ** 2;
  return {
    value: { Icr_mm4: icr },
    intermediates: { n_modular_oran: n, x_notr_eksen_mm: x, x_d_orani: x / i.d_mm, Icr_cm4: icr / 1e4 },
    standardsUsed: [STD],
  };
}

export const kesitCatlamisAtaletIcr: CalcModule<KesitCatlamisAtaletIcrInput, KesitCatlamisAtaletIcrOutput> = {
  id: "kesit-catlamis-atalet-icr",
  title: "Çatlamış Kesit Atalet Momenti (Icr)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: kesitCatlamisAtaletIcrInputSchema,
  compute,
};
