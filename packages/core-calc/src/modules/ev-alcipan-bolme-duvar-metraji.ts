import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Alçıpan bölme duvar metrajı: levha = A·yüz·kat·(1 + fire)/Alevha; dikme = ⌈L/aralık⌉ + 1 (adet), U/C profil (taban+tavan) = 2L;
// vida = levha yüzey alanı × vida/m². Açıklık (kapı/pencere) alanı düşülür; profil boyu açıklıklar için düzeltilmez.
export const evAlcipanBolmeDuvarMetrajiInputSchema = z.object({
  duvarUzunlugu_m: z.number().positive(),
  duvarYuksekligi_m: z.number().positive(),
  aciklikAlani_m2: z.number().min(0),
  yuzSayisi: z.enum(["1", "2"]),
  katSayisi: z.number().int().min(1).max(3),
  levhaEn_m: z.number().positive(),
  levhaBoy_m: z.number().positive(),
  dikmeAraligi_m: z.number().positive(),
  profilBoyu_m: z.number().positive(),
  vidaAdetM2: z.number().min(0),
  firePayi_pct: z.number().min(0).max(30),
});
export type EvAlcipanBolmeDuvarMetrajiInput = z.infer<typeof evAlcipanBolmeDuvarMetrajiInputSchema>;
export interface EvAlcipanBolmeDuvarMetrajiOutput {
  levhaAdedi: number;
}

const STD = "Geometrik metraj (üretici sistem detayından teyit edilmelidir)";

function compute(i: EvAlcipanBolmeDuvarMetrajiInput): CalcResult<EvAlcipanBolmeDuvarMetrajiOutput> {
  const brut = i.duvarUzunlugu_m * i.duvarYuksekligi_m;
  const net = Math.max(0, brut - i.aciklikAlani_m2);
  const levhaAlani = net * Number(i.yuzSayisi) * i.katSayisi;
  const levhaAdedi = Math.ceil((levhaAlani * (1 + i.firePayi_pct / 100)) / (i.levhaEn_m * i.levhaBoy_m) - 1e-9);
  const dikme = Math.ceil(i.duvarUzunlugu_m / i.dikmeAraligi_m - 1e-9) + 1;
  const profilToplam = 2 * i.duvarUzunlugu_m;
  return {
    value: { levhaAdedi },
    intermediates: {
      netDuvarAlani_m2: net,
      levhaYuzeyAlani_m2: levhaAlani,
      dikmeAdedi: dikme,
      yatayProfilUzunlugu_m: profilToplam,
      yatayProfilAdedi: Math.ceil(profilToplam / i.profilBoyu_m - 1e-9),
      vidaAdedi: Math.ceil(levhaAlani * i.vidaAdetM2),
    },
    standardsUsed: [STD],
  };
}

export const evAlcipanBolmeDuvarMetraji: CalcModule<EvAlcipanBolmeDuvarMetrajiInput, EvAlcipanBolmeDuvarMetrajiOutput> = {
  id: "ev-alcipan-bolme-duvar-metraji",
  title: "Alçıpan Bölme Duvar Malzeme Metrajı",
  discipline: "ev",
  standards: [STD],
  inputSchema: evAlcipanBolmeDuvarMetrajiInputSchema,
  compute,
};
