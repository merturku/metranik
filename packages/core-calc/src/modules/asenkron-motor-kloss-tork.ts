import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kloss formülü: T/Tmaks = 2/(s/sk + sk/s); sk = sn·(λ + √(λ²−1)), λ = Tmaks/Tn.
// Stator direnci ihmal edilir (basitleştirilmiş moment–kayma eğrisi).
export const asenkronMotorKlossTorkInputSchema = z.object({
  Tn_Nm: z.number().positive(),
  sn: z.number().positive().lt(1),
  lambda: z.number().gt(1),
  s: z.number().positive().max(1),
});
export type AsenkronMotorKlossTorkInput = z.infer<typeof asenkronMotorKlossTorkInputSchema>;
export interface AsenkronMotorKlossTorkOutput {
  T_Nm: number;
}

const STD = "Kloss formülü (asenkron makine moment–kayma bağıntısı; IEC 60034-1 anma değerleri)";

function compute(i: AsenkronMotorKlossTorkInput): CalcResult<AsenkronMotorKlossTorkOutput> {
  const sk = i.sn * (i.lambda + Math.sqrt(i.lambda ** 2 - 1));
  const tmaks = i.lambda * i.Tn_Nm;
  const moment = (s: number) => (2 * tmaks) / (s / sk + sk / s);
  const t = moment(i.s);
  return {
    value: { T_Nm: t },
    intermediates: {
      sk: sk,
      Tmaks_Nm: tmaks,
      T_Tmaks: t / tmaks,
      Tkalkis_Nm: moment(1),
      Tkalkis_Tn: moment(1) / i.Tn_Nm,
    },
    standardsUsed: [STD],
  };
}

export const asenkronMotorKlossTork: CalcModule<AsenkronMotorKlossTorkInput, AsenkronMotorKlossTorkOutput> = {
  id: "asenkron-motor-kloss-tork",
  title: "Asenkron Motor Moment–Kayma Eğrisi (Kloss)",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: asenkronMotorKlossTorkInputSchema,
  compute,
};
