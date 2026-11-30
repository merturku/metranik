import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Rüzgâr türbini gücü: P = ½·ρ·A·v³·Cp·η. Cp Betz sınırı 16/27 ≈ 0,593'ü aşamaz (fiziksel üst sınır).
export const evKucukRuzgarTurbiniGucuInputSchema = z.object({
  rotorCapi_m: z.number().positive(),
  ruzgarHizi_ms: z.number().positive(),
  Cp: z.number().positive(),
  verimJenerator: z.number().positive().max(1),
  yogunluk_kgm3: z.number().positive(),
});
export type EvKucukRuzgarTurbiniGucuInput = z.infer<typeof evKucukRuzgarTurbiniGucuInputSchema>;
export interface EvKucukRuzgarTurbiniGucuOutput {
  P_W: number;
}

const BETZ = 16 / 27;
const STD = "Rüzgâr enerjisi: P = ½ρAv³Cp (Betz sınırı Cp ≤ 16/27)";

function compute(i: EvKucukRuzgarTurbiniGucuInput): CalcResult<EvKucukRuzgarTurbiniGucuOutput> {
  const alan = (Math.PI / 4) * i.rotorCapi_m ** 2;
  const pRuzgar = 0.5 * i.yogunluk_kgm3 * alan * i.ruzgarHizi_ms ** 3;
  const p = pRuzgar * i.Cp * i.verimJenerator;
  return {
    value: { P_W: p },
    intermediates: {
      supurmeAlani_m2: alan,
      ruzgarGucu_W: pRuzgar,
      betzSiniriGuc_W: pRuzgar * BETZ,
      gunlukEnerjiSabitHizda_kWh: (p * 24) / 1000,
    },
    standardsUsed: [STD],
    verdict:
      i.Cp <= BETZ
        ? { status: "uygun", note: "Cp, Betz sınırı (0,593) içinde." }
        : { status: "uygunsuz", note: "Cp > 0,593: Betz sınırını aşan değer fiziksel olarak mümkün değildir." },
  };
}

export const evKucukRuzgarTurbiniGucu: CalcModule<EvKucukRuzgarTurbiniGucuInput, EvKucukRuzgarTurbiniGucuOutput> = {
  id: "ev-kucuk-ruzgar-turbini-gucu",
  title: "Küçük Rüzgâr Türbini Gücü",
  discipline: "ev",
  standards: [STD],
  inputSchema: evKucukRuzgarTurbiniGucuInputSchema,
  compute,
};
