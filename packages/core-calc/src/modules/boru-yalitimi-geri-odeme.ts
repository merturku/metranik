import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Boru yalıtımı geri ödeme: birim boy kayıp q' = ΔT/R', çıplak R' = 1/(h·π·D1); yalıtımlı
// R' = ln(D2/D1)/(2πλ) + 1/(h·π·D2) (boru et direnci ihmal). Yıllık enerji = Δq'·L·t, yakıt = E/η.
export const boruYalitimiGeriOdemeInputSchema = z.object({
  boruDisCapi_mm: z.number().positive(),
  yalitimKalinligi_mm: z.number().positive(),
  yalitimLambda_WmK: z.number().positive(),
  yuzeyTasinimKatsayisi_Wm2K: z.number().positive(),
  akiskanSicakligi_C: z.number(),
  ortamSicakligi_C: z.number(),
  boruUzunlugu_m: z.number().positive(),
  yillikSaat_h: z.number().positive().max(8760),
  yakitBirimFiyati_TLkWh: z.number().min(0),
  kazanVerimi: z.number().gt(0).max(1),
  yalitimYatirimi_TLm: z.number().min(0),
});
export type BoruYalitimiGeriOdemeInput = z.infer<typeof boruYalitimiGeriOdemeInputSchema>;
export interface BoruYalitimiGeriOdemeOutput {
  geriOdemeSuresi_yil: number | null;
}

const STD = "Silindirik iletim + taşınım direnç ağı (EN ISO 12241 ısı kaybı yöntemi); basit geri ödeme";

function compute(i: BoruYalitimiGeriOdemeInput): CalcResult<BoruYalitimiGeriOdemeOutput> {
  const d1 = i.boruDisCapi_mm / 1000;
  const d2 = d1 + (2 * i.yalitimKalinligi_mm) / 1000;
  const dT = i.akiskanSicakligi_C - i.ortamSicakligi_C;
  const rCiplak = 1 / (i.yuzeyTasinimKatsayisi_Wm2K * Math.PI * d1);
  const rYalitimli = Math.log(d2 / d1) / (2 * Math.PI * i.yalitimLambda_WmK) + 1 / (i.yuzeyTasinimKatsayisi_Wm2K * Math.PI * d2);
  const qC = dT / rCiplak;
  const qY = dT / rYalitimli;
  const azalan = qC - qY;
  const enerji = (azalan * i.boruUzunlugu_m * i.yillikSaat_h) / 1000;
  const tasarruf = (enerji / i.kazanVerimi) * i.yakitBirimFiyati_TLkWh;
  const yatirim = i.yalitimYatirimi_TLm * i.boruUzunlugu_m;
  const sure = tasarruf > 0 ? yatirim / tasarruf : null;
  return {
    value: { geriOdemeSuresi_yil: sure },
    intermediates: { ciplakKayip_Wm: qC, yalitimliKayip_Wm: qY, azalanKayip_Wm: azalan, yillikEnerjiTasarrufu_kWh: enerji, yillikParaTasarrufu_TL: tasarruf, yatirim_TL: yatirim },
    standardsUsed: [STD],
  };
}

export const boruYalitimiGeriOdeme: CalcModule<BoruYalitimiGeriOdemeInput, BoruYalitimiGeriOdemeOutput> = {
  id: "boru-yalitimi-geri-odeme",
  title: "Boru Yalıtımı Enerji Tasarrufu ve Geri Ödeme",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: boruYalitimiGeriOdemeInputSchema,
  compute,
};
