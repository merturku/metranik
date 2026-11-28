import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Taze beton yüzeyinden su buharlaşma hızı (Menzel, ACI 305R): E = 5·[(Tc+18)^2,5 − r·(Ta+18)^2,5]·(V+4)·10⁻⁶ kg/m²/h,
// r = bağıl nem (0–1), V rüzgâr hızı (km/h). E ≥ 1,0 kg/m²/h plastik rötre çatlağı için kritik; 0,5 üstü tedbir önerilir.
export const betonSuBuharlasmaHiziMenzelInputSchema = z.object({
  betonSicakligi_C: z.number().min(-10).max(50),
  havaSicakligi_C: z.number().min(-10).max(50),
  bagilNem_pct: z.number().min(0).max(100),
  ruzgarHizi_kmh: z.number().min(0),
});
export type BetonSuBuharlasmaHiziMenzelInput = z.infer<typeof betonSuBuharlasmaHiziMenzelInputSchema>;
export interface BetonSuBuharlasmaHiziMenzelOutput {
  buharlasmaHizi_kgm2h: number;
}

const STD = "ACI 305R (Menzel eşitliği, nomogram yerine formül); eşik değerleri şartnameden teyit edilmelidir";

function compute(input: BetonSuBuharlasmaHiziMenzelInput): CalcResult<BetonSuBuharlasmaHiziMenzelOutput> {
  const r = input.bagilNem_pct / 100;
  const terimBeton = Math.pow(input.betonSicakligi_C + 18, 2.5);
  const terimHava = Math.pow(input.havaSicakligi_C + 18, 2.5);
  const E = Math.max(0, 5 * (terimBeton - r * terimHava) * (input.ruzgarHizi_kmh + 4) * 1e-6);
  return {
    value: { buharlasmaHizi_kgm2h: E },
    intermediates: { beton_terimi: terimBeton, hava_terimi_x_nem: r * terimHava, ruzgar_carpani: input.ruzgarHizi_kmh + 4 },
    standardsUsed: [STD],
    verdict:
      E >= 1.0
        ? { status: "uygunsuz", note: "Buharlaşma 1,0 kg/m²/h üstünde: plastik rötre çatlağı riski yüksek; rüzgâr perdesi, buğulama veya kür maddesi uygulayın." }
        : E >= 0.5
          ? { status: "sinirda", note: "Buharlaşma 0,5–1,0 kg/m²/h: erken kür/tedbir önerilir." }
          : { status: "uygun", note: "Buharlaşma düşük; standart kür yeterli." },
  };
}

export const betonSuBuharlasmaHiziMenzel: CalcModule<BetonSuBuharlasmaHiziMenzelInput, BetonSuBuharlasmaHiziMenzelOutput> = {
  id: "beton-su-buharlasma-hizi-menzel",
  title: "Taze Beton Yüzey Su Buharlaşma Hızı",
  discipline: "insaat",
  standards: [STD],
  inputSchema: betonSuBuharlasmaHiziMenzelInputSchema,
  compute,
};
