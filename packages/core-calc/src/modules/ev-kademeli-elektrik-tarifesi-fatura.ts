import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// İki kademeli (basamaklı) elektrik tarifesi: limit altı birim fiyat p1, limit üstü p2.
// Fatura = (E1·p1 + E2·p2 + sabit)·(1 + vergi). Fiyat/limit değerleri güncel tarifeden kullanıcı girdisidir.
export const evKademeliElektrikTarifesiFaturaInputSchema = z.object({
  tuketim_kWh: z.number().min(0),
  kademeLimiti_kWh: z.number().min(0),
  birimFiyat1_TL_kWh: z.number().min(0),
  birimFiyat2_TL_kWh: z.number().min(0),
  sabitBedel_TL: z.number().min(0),
  vergiOrani: z.number().min(0).max(1),
});
export type EvKademeliElektrikTarifesiFaturaInput = z.infer<typeof evKademeliElektrikTarifesiFaturaInputSchema>;
export interface EvKademeliElektrikTarifesiFaturaOutput {
  toplamFatura_TL: number;
}

const STD = "Tarife hesabı (standart yok); fiyatlar güncel tarifeden";

function compute(input: EvKademeliElektrikTarifesiFaturaInput): CalcResult<EvKademeliElektrikTarifesiFaturaOutput> {
  const e1 = Math.min(input.tuketim_kWh, input.kademeLimiti_kWh);
  const e2 = Math.max(0, input.tuketim_kWh - input.kademeLimiti_kWh);
  const enerji = e1 * input.birimFiyat1_TL_kWh + e2 * input.birimFiyat2_TL_kWh;
  const matrah = enerji + input.sabitBedel_TL;
  const toplam = matrah * (1 + input.vergiOrani);
  return {
    value: { toplamFatura_TL: toplam },
    intermediates: {
      kademe1_kWh: e1,
      kademe2_kWh: e2,
      enerji_bedeli_TL: enerji,
      vergi_TL: matrah * input.vergiOrani,
      ortalama_birim_fiyat_TL_kWh: input.tuketim_kWh > 0 ? toplam / input.tuketim_kWh : 0,
      marjinal_fiyat_TL_kWh: (e2 > 0 || input.tuketim_kWh >= input.kademeLimiti_kWh ? input.birimFiyat2_TL_kWh : input.birimFiyat1_TL_kWh) * (1 + input.vergiOrani),
    },
    standardsUsed: [STD],
  };
}

export const evKademeliElektrikTarifesiFatura: CalcModule<EvKademeliElektrikTarifesiFaturaInput, EvKademeliElektrikTarifesiFaturaOutput> = {
  id: "ev-kademeli-elektrik-tarifesi-fatura",
  title: "Kademeli Elektrik Tarifesi Faturası",
  discipline: "ev",
  standards: [STD],
  inputSchema: evKademeliElektrikTarifesiFaturaInputSchema,
  compute,
};
