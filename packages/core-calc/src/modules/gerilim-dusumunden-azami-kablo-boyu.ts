import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// İzin verilen gerilim düşümünden azami kablo boyu: ΔU = k·I·L·(R'cosφ + X'sinφ), k = √3 (3 faz) veya 2 (1 faz).
// L_maks = (ΔU%/100·U) / (k·I·(R'cosφ + X'sinφ)).  IEC 60364-5-52 Ek G.
export const gerilimDusumundenAzamiKabloBoyuInputSchema = z.object({
  fazSayisi: z.union([z.literal(1), z.literal(3)]),
  anmaGerilimi_V: z.number().positive(),
  yukAkimi_A: z.number().positive(),
  direnc_ohm_km: z.number().min(0),
  reaktans_ohm_km: z.number().min(0),
  gucFaktoru: z.number().min(0.1).max(1),
  izinVerilenDusum_yuzde: z.number().positive().max(20),
});
export type GerilimDusumundenAzamiKabloBoyuInput = z.infer<typeof gerilimDusumundenAzamiKabloBoyuInputSchema>;
export interface GerilimDusumundenAzamiKabloBoyuOutput {
  azamiKabloBoyu_m: number;
}

const STD = "IEC 60364-5-52 Ek G (gerilim düşümü); IEC 60364-5-52 §525";

function compute(input: GerilimDusumundenAzamiKabloBoyuInput): CalcResult<GerilimDusumundenAzamiKabloBoyuOutput> {
  const k = input.fazSayisi === 3 ? Math.sqrt(3) : 2;
  const sinfi = Math.sqrt(1 - input.gucFaktoru ** 2);
  const zEtkin = input.direnc_ohm_km * input.gucFaktoru + input.reaktans_ohm_km * sinfi; // Ω/km
  const dUizin = (input.izinVerilenDusum_yuzde / 100) * input.anmaGerilimi_V;
  const lKm = zEtkin > 0 ? dUizin / (k * input.yukAkimi_A * zEtkin) : Infinity;
  return {
    value: { azamiKabloBoyu_m: lKm * 1000 },
    intermediates: {
      izin_verilen_dusum_V: dUizin,
      etkin_empedans_ohm_km: zEtkin,
      birim_boy_dusumu_V_km: k * input.yukAkimi_A * zEtkin,
      k_carpani: k,
    },
    standardsUsed: [STD],
  };
}

export const gerilimDusumundenAzamiKabloBoyu: CalcModule<GerilimDusumundenAzamiKabloBoyuInput, GerilimDusumundenAzamiKabloBoyuOutput> = {
  id: "gerilim-dusumunden-azami-kablo-boyu",
  title: "Gerilim Düşümünden Azami Kablo Boyu",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: gerilimDusumundenAzamiKabloBoyuInputSchema,
  compute,
};
