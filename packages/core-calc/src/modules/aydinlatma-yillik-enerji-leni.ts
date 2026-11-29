import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Aydınlatma yıllık enerji göstergesi LENI (EN 15193-1): W = Pn·Fc·[tD·FO·FD + tN]/1000 + Wp,
// Wp = Ppc·(8760 − tD − tN)/1000 (bekleme/parazitik; acil aydınlatma şarjı dahil değil), LENI = W/A [kWh/(m²·yıl)].
export const aydinlatmaYillikEnerjiLeniInputSchema = z.object({
  kurulanGuc_W: z.number().positive(),
  sabitAydinlikFaktoru: z.number().gt(0).max(1),
  doluluk_FO: z.number().gt(0).max(1),
  gunisigi_FD: z.number().gt(0).max(1),
  gunduzSaat_h: z.number().min(0).max(8760),
  geceSaat_h: z.number().min(0).max(8760),
  beklemeGucu_W: z.number().min(0),
  alan_m2: z.number().positive(),
}).refine((v) => v.gunduzSaat_h + v.geceSaat_h <= 8760, { message: "Gündüz + gece saati 8760 h'yi aşamaz" });
export type AydinlatmaYillikEnerjiLeniInput = z.infer<typeof aydinlatmaYillikEnerjiLeniInputSchema>;
export interface AydinlatmaYillikEnerjiLeniOutput {
  leni_kWhm2yil: number;
}

const STD = "EN 15193-1 (binaların enerji performansı — aydınlatma enerji gereksinimi, LENI)";

function compute(i: AydinlatmaYillikEnerjiLeniInput): CalcResult<AydinlatmaYillikEnerjiLeniOutput> {
  const wl = (i.kurulanGuc_W * i.sabitAydinlikFaktoru * (i.gunduzSaat_h * i.doluluk_FO * i.gunisigi_FD + i.geceSaat_h)) / 1000;
  const wp = (i.beklemeGucu_W * (8760 - i.gunduzSaat_h - i.geceSaat_h)) / 1000;
  const toplam = wl + wp;
  return {
    value: { leni_kWhm2yil: toplam / i.alan_m2 },
    intermediates: { aydinlatmaEnerjisi_kWh: wl, beklemeEnerjisi_kWh: wp, toplamEnerji_kWh: toplam },
    standardsUsed: [STD],
  };
}

export const aydinlatmaYillikEnerjiLeni: CalcModule<AydinlatmaYillikEnerjiLeniInput, AydinlatmaYillikEnerjiLeniOutput> = {
  id: "aydinlatma-yillik-enerji-leni",
  title: "Aydınlatma Yıllık Enerji Göstergesi (LENI)",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: aydinlatmaYillikEnerjiLeniInputSchema,
  compute,
};
