import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Sol-air sıcaklığı: Te = To + α·It/ho − ε·ΔR/ho (ASHRAE Fundamentals). Dış yüzeye gelen güneş ışınımı ve gökyüzüne
// uzun dalga ışınım kaybı, yalnız dış hava sıcaklığıyla eşdeğer tek bir sıcaklığa indirgenir. ΔR (gökyüzü kaybı):
// yatay yüzeyde ≈ 63 W/m², düşey yüzeyde 0 (ASHRAE önerisi).
export const solHavaSicakligiInputSchema = z.object({
  disHavaSicakligi_C: z.number().min(-60).max(70),
  yuzeyAbsorptivitesi: z.number().min(0).max(1),
  yuzeyEmisivitesi: z.number().min(0).max(1),
  gunesIsinimi_Wm2: z.number().min(0).max(1500),
  disTasinimKatsayisi_Wm2K: z.number().positive(),
  yuzeyYonu: z.enum(["dusey", "yatay"]),
  uDegeri_Wm2K: z.number().min(0),
  icSicaklik_C: z.number().min(-20).max(60),
});
export type SolHavaSicakligiInput = z.infer<typeof solHavaSicakligiInputSchema>;
export interface SolHavaSicakligiOutput {
  solHavaSicakligi_C: number;
}

const STD = "ASHRAE Handbook Fundamentals, Nonresidential Cooling and Heating Load Calculations (sol-air sıcaklığı)";
const DR_YATAY_WM2 = 63;

function compute(i: SolHavaSicakligiInput): CalcResult<SolHavaSicakligiOutput> {
  const gunes = (i.yuzeyAbsorptivitesi * i.gunesIsinimi_Wm2) / i.disTasinimKatsayisi_Wm2K;
  const dR = i.yuzeyYonu === "yatay" ? DR_YATAY_WM2 : 0;
  const uzunDalga = (i.yuzeyEmisivitesi * dR) / i.disTasinimKatsayisi_Wm2K;
  const te = i.disHavaSicakligi_C + gunes - uzunDalga;
  const q = i.uDegeri_Wm2K * (te - i.icSicaklik_C);
  return {
    value: { solHavaSicakligi_C: te },
    intermediates: {
      gunesTerimi_K: gunes,
      uzunDalgaTerimi_K: uzunDalga,
      sicaklikFarki_K: te - i.disHavaSicakligi_C,
      isiAkisi_Wm2: q,
    },
    standardsUsed: [STD],
  };
}

export const solHavaSicakligi: CalcModule<SolHavaSicakligiInput, SolHavaSicakligiOutput> = {
  id: "sol-hava-sicakligi",
  title: "Sol-Air (Güneş-Hava) Sıcaklığı",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: solHavaSicakligiInputSchema,
  compute,
};
