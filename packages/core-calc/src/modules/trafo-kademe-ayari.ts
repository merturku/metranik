import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Primer sargı kademe değiştirici: primer sarım oranı Un·(1 + k·adım/100); Usec = Usec,n·Uprim/(Un·(1 + k·adım/100)).
// Hedef sekonder gerilime en yakın kademe k ∈ [−kmaks, +kmaks] aranır (yüksek k → sekonder gerilim düşer).
export const trafoKademeAyariInputSchema = z.object({
  Uprim_V: z.number().positive(),
  UprimAnma_V: z.number().positive(),
  UsecAnma_V: z.number().positive(),
  kademeAdimi_pct: z.number().positive(),
  kmaks: z.number().int().positive(),
  hedefSec_V: z.number().positive(),
  tolerans_pct: z.number().positive(),
});
export type TrafoKademeAyariInput = z.infer<typeof trafoKademeAyariInputSchema>;
export interface TrafoKademeAyariOutput {
  kademe: number;
}

const STD = "IEC 60076-1 (kademe değiştirici, sarım oranı ± adım)";

function compute(i: TrafoKademeAyariInput): CalcResult<TrafoKademeAyariOutput> {
  const usec = (k: number) => (i.UsecAnma_V * i.Uprim_V) / (i.UprimAnma_V * (1 + (k * i.kademeAdimi_pct) / 100));
  let enIyi = 0;
  let enKucukFark = Infinity;
  for (let k = -i.kmaks; k <= i.kmaks; k++) {
    const f = Math.abs(usec(k) - i.hedefSec_V);
    if (f < enKucukFark) {
      enKucukFark = f;
      enIyi = k;
    }
  }
  const u = usec(enIyi);
  const sapma = ((u - i.hedefSec_V) / i.hedefSec_V) * 100;
  return {
    value: { kademe: enIyi },
    intermediates: {
      Usec_kademe0_V: usec(0),
      Usec_secilen_V: u,
      sapma_pct: sapma,
    },
    standardsUsed: [STD],
    verdict:
      Math.abs(sapma) <= i.tolerans_pct
        ? { status: "uygun", note: "Seçilen kademede sekonder gerilim hedef toleransı içinde." }
        : { status: "uygunsuz", note: "Kademe aralığı yetersiz: hedef gerilime tolerans içinde ulaşılamıyor." },
  };
}

export const trafoKademeAyari: CalcModule<TrafoKademeAyariInput, TrafoKademeAyariOutput> = {
  id: "trafo-kademe-ayari",
  title: "Trafo Kademe (Tap) Ayarı ile Sekonder Gerilim",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: trafoKademeAyariInputSchema,
  compute,
};
