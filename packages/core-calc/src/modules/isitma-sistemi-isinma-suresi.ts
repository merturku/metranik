import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Hidronik sistemin soğuk başlangıçtan hedef sıcaklığa ısınma süresi (toplam ısıl kütle, doğrusal yaklaşım):
// t = (V·ρ·cp,su + m_çelik·c_çelik)·ΔT / (P_kazan − P_kayıp). Su ρ = 1000 kg/m³, cp = 4,186 kJ/kgK; çelik c = 0,49 kJ/kgK.
export const isitmaSistemiIsinmaSuresiInputSchema = z
  .object({
    suHacmi_L: z.number().positive(),
    celikKutlesi_kg: z.number().min(0),
    baslangicSicakligi_C: z.number().min(-10).max(100),
    hedefSicaklik_C: z.number().min(0).max(130),
    kazanGucu_kW: z.number().positive(),
    ortalamaKayip_kW: z.number().min(0),
  })
  .refine((v) => v.hedefSicaklik_C > v.baslangicSicakligi_C, { message: "Hedef sıcaklık başlangıçtan büyük olmalı" });
export type IsitmaSistemiIsinmaSuresiInput = z.infer<typeof isitmaSistemiIsinmaSuresiInputSchema>;
export interface IsitmaSistemiIsinmaSuresiOutput {
  sure_dk: number | null;
}

const STD = "Enerji dengesi (toplam ısıl kütle; doğrusal ısınma yaklaşımı)";
const CP_SU = 4.186;
const C_CELIK = 0.49;

function compute(i: IsitmaSistemiIsinmaSuresiInput): CalcResult<IsitmaSistemiIsinmaSuresiOutput> {
  const kapasite = i.suHacmi_L * CP_SU + i.celikKutlesi_kg * C_CELIK; // kJ/K
  const dT = i.hedefSicaklik_C - i.baslangicSicakligi_C;
  const enerji = kapasite * dT; // kJ
  const net = i.kazanGucu_kW - i.ortalamaKayip_kW;
  if (net <= 0) {
    return {
      value: { sure_dk: null },
      intermediates: { isilKapasite_kJK: kapasite, gerekliEnerji_kWh: enerji / 3600, netGuc_kW: net },
      standardsUsed: [STD],
      verdict: { status: "uygunsuz", note: "Kazan gücü ortalama kayıpları karşılamıyor; sistem hedef sıcaklığa ulaşamaz." },
    };
  }
  const t = enerji / net / 60;
  return {
    value: { sure_dk: t },
    intermediates: { isilKapasite_kJK: kapasite, gerekliEnerji_kWh: enerji / 3600, netGuc_kW: net, sure_saat: t / 60 },
    standardsUsed: [STD],
  };
}

export const isitmaSistemiIsinmaSuresi: CalcModule<IsitmaSistemiIsinmaSuresiInput, IsitmaSistemiIsinmaSuresiOutput> = {
  id: "isitma-sistemi-isinma-suresi",
  title: "Hidronik Sistem Isınma Süresi",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: isitmaSistemiIsinmaSuresiInputSchema,
  compute,
};
