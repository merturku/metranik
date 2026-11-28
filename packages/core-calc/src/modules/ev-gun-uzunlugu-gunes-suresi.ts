import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Gün uzunluğu: saat açısı cos ωs = −tanφ·tanδ; N = 2ωs/15 (saat). Deklinasyon Cooper: δ = 23,45°·sin(360(284+n)/365).
// Kutup gündüzü/gecesi: |tanφ·tanδ| ≥ 1.
export const evGunUzunluguGunesSuresiInputSchema = z.object({
  enlem_derece: z.number().min(-90).max(90),
  yilinGunu: z.number().int().min(1).max(366),
});
export type EvGunUzunluguGunesSuresiInput = z.infer<typeof evGunUzunluguGunesSuresiInputSchema>;
export interface EvGunUzunluguGunesSuresiOutput {
  gunUzunlugu_saat: number;
}

const STD = "Güneş geometrisi (Duffie & Beckman, Solar Engineering of Thermal Processes) – Cooper deklinasyonu";

function compute(input: EvGunUzunluguGunesSuresiInput): CalcResult<EvGunUzunluguGunesSuresiOutput> {
  const rad = Math.PI / 180;
  const delta = 23.45 * Math.sin((360 * (284 + input.yilinGunu) / 365) * rad);
  const x = -Math.tan(input.enlem_derece * rad) * Math.tan(delta * rad);
  let N: number;
  let durum: string;
  if (x >= 1) {
    N = 0;
    durum = "kutup gecesi";
  } else if (x <= -1) {
    N = 24;
    durum = "kutup gündüzü";
  } else {
    N = (2 * Math.acos(x)) / rad / 15;
    durum = "normal";
  }
  const ws = N === 0 || N === 24 ? "—" : Math.acos(x) / rad;
  return {
    value: { gunUzunlugu_saat: N },
    intermediates: {
      deklinasyon_derece: delta,
      saat_acisi_ws_derece: ws,
      gun_dogumu_yerel_gunes_saati: N === 0 || N === 24 ? "—" : 12 - N / 2,
      gun_batimi_yerel_gunes_saati: N === 0 || N === 24 ? "—" : 12 + N / 2,
      durum,
    },
    standardsUsed: [STD],
  };
}

export const evGunUzunluguGunesSuresi: CalcModule<EvGunUzunluguGunesSuresiInput, EvGunUzunluguGunesSuresiOutput> = {
  id: "ev-gun-uzunlugu-gunes-suresi",
  title: "Gün Uzunluğu ve Güneş Doğuş/Batış Saati",
  discipline: "ev",
  standards: [STD],
  inputSchema: evGunUzunluguGunesSuresiInputSchema,
  compute,
};
