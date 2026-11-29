import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Eğik yüzeye gelen toplam güneş ışınımı, izotropik gökyüzü modeli (Liu-Jordan; Duffie & Beckman):
// Gt = DNI·cosθ + Gd·(1 + cosβ)/2 + GHI·ρg·(1 − cosβ)/2, cosθ = sin(αs)·cosβ + cos(αs)·sinβ·cos(γs − γ).
export const evEgikYuzeyGunesIsinimiInputSchema = z.object({
  dogrudanNormalIsinim_Wm2: z.number().min(0).max(1200),
  yayiliYatayIsinim_Wm2: z.number().min(0).max(800),
  gunesYuksekligi_deg: z.number().min(0.1).max(90),
  gunesAzimutu_deg: z.number().min(-180).max(180),
  yuzeyEgimi_deg: z.number().min(0).max(90),
  yuzeyAzimutu_deg: z.number().min(-180).max(180),
  yerAlbedosu: z.number().min(0).max(1),
});
export type EvEgikYuzeyGunesIsinimiInput = z.infer<typeof evEgikYuzeyGunesIsinimiInputSchema>;
export interface EvEgikYuzeyGunesIsinimiOutput {
  egikYuzeyIsinimi_Wm2: number;
}

const STD = "Duffie & Beckman, Solar Engineering of Thermal Processes (izotropik gökyüzü modeli)";
const RAD = Math.PI / 180;

function compute(i: EvEgikYuzeyGunesIsinimiInput): CalcResult<EvEgikYuzeyGunesIsinimiOutput> {
  const as = i.gunesYuksekligi_deg * RAD;
  const b = i.yuzeyEgimi_deg * RAD;
  const cosTeta = Math.sin(as) * Math.cos(b) + Math.cos(as) * Math.sin(b) * Math.cos((i.gunesAzimutu_deg - i.yuzeyAzimutu_deg) * RAD);
  const dogrudan = i.dogrudanNormalIsinim_Wm2 * Math.max(0, cosTeta);
  const ghi = i.dogrudanNormalIsinim_Wm2 * Math.sin(as) + i.yayiliYatayIsinim_Wm2;
  const yayili = (i.yayiliYatayIsinim_Wm2 * (1 + Math.cos(b))) / 2;
  const yansima = (ghi * i.yerAlbedosu * (1 - Math.cos(b))) / 2;
  return {
    value: { egikYuzeyIsinimi_Wm2: dogrudan + yayili + yansima },
    intermediates: { cosGelisAcisi: cosTeta, yatayToplam_Wm2: ghi, dogrudanBilesen_Wm2: dogrudan, yayiliBilesen_Wm2: yayili, yansimaBileseni_Wm2: yansima },
    standardsUsed: [STD],
  };
}

export const evEgikYuzeyGunesIsinimi: CalcModule<EvEgikYuzeyGunesIsinimiInput, EvEgikYuzeyGunesIsinimiOutput> = {
  id: "ev-egik-yuzey-gunes-isinimi",
  title: "Eğik Yüzeye Gelen Güneş Işınımı",
  discipline: "ev",
  standards: [STD],
  inputSchema: evEgikYuzeyGunesIsinimiInputSchema,
  compute,
};
