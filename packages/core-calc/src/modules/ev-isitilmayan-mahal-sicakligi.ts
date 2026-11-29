import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Isıtılmayan mahal (bodrum, garaj, çatı arası, merdiven boşluğu) sıcaklığı — TS EN ISO 13789 denge yaklaşımı:
// θu = (Hiu·θi + Hue·θe)/(Hiu + Hue), b = Hue/(Hiu + Hue). H = iletim (ΣU·A) + havalandırma (0,34·n·V).
export const evIsitilmayanMahalSicakligiInputSchema = z.object({
  isitilanIletim_WK: z.number().positive(),
  disariIletim_WK: z.number().min(0),
  mahalHacmi_m3: z.number().min(0),
  mahalHavaDegisimi_1h: z.number().min(0),
  icSicaklik_C: z.number().min(-10).max(40),
  disSicaklik_C: z.number().min(-60).max(50),
});
export type EvIsitilmayanMahalSicakligiInput = z.infer<typeof evIsitilmayanMahalSicakligiInputSchema>;
export interface EvIsitilmayanMahalSicakligiOutput {
  mahalSicakligi_C: number;
}

const STD = "TS EN ISO 13789 (ısıl performans — iletim ve havalandırma ısı transfer katsayıları; ısıtılmayan mahal)";
const RHO_CP_WH = 0.34; // Wh/(m³·K)

function compute(i: EvIsitilmayanMahalSicakligiInput): CalcResult<EvIsitilmayanMahalSicakligiOutput> {
  const hVent = RHO_CP_WH * i.mahalHavaDegisimi_1h * i.mahalHacmi_m3;
  const hue = i.disariIletim_WK + hVent;
  const toplam = i.isitilanIletim_WK + hue;
  const b = hue / toplam;
  const tu = (i.isitilanIletim_WK * i.icSicaklik_C + hue * i.disSicaklik_C) / toplam;
  const q = i.isitilanIletim_WK * (i.icSicaklik_C - tu);
  return {
    value: { mahalSicakligi_C: tu },
    intermediates: { H_havalandirma_WK: hVent, H_ue_WK: hue, b_faktoru: b, isitilandanKayip_W: q },
    standardsUsed: [STD],
  };
}

export const evIsitilmayanMahalSicakligi: CalcModule<EvIsitilmayanMahalSicakligiInput, EvIsitilmayanMahalSicakligiOutput> = {
  id: "ev-isitilmayan-mahal-sicakligi",
  title: "Isıtılmayan Mahal (Bodrum/Garaj) Sıcaklığı",
  discipline: "ev",
  standards: [STD],
  inputSchema: evIsitilmayanMahalSicakligiInputSchema,
  compute,
};
