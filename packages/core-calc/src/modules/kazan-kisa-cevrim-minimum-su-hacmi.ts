import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kazan kısa çevrim (short-cycling) önleme: kazan en düşük gücünde yük aşımı (Qmin − Qyük) minimum yanma süresi boyunca
// sistem suyunda izin verilen sıcaklık bandı kadar ısınma yaratır: V = (Qmin − Qyük)·t_on/(ρ·cp·ΔTband).
export const kazanKisaCevrimMinimumSuHacmiInputSchema = z.object({
  kazanMinGucu_kW: z.number().positive(),
  anlikYuk_kW: z.number().min(0),
  minYanmaSuresi_dk: z.number().positive(),
  sicaklikBandi_K: z.number().positive(),
  mevcutSuHacmi_L: z.number().min(0),
});
export type KazanKisaCevrimMinimumSuHacmiInput = z.infer<typeof kazanKisaCevrimMinimumSuHacmiInputSchema>;
export interface KazanKisaCevrimMinimumSuHacmiOutput {
  gerekliSuHacmi_L: number;
}

const STD = "Enerji dengesi V = Q·t/(ρ·cp·ΔT); EN 12828 sistem su hacmi esasları (üretici min. çalışma süresi)";
const RHO_CP = 4.186 * 1000; // kJ/(m³·K) (ρ = 1000 kg/m³)

function compute(input: KazanKisaCevrimMinimumSuHacmiInput): CalcResult<KazanKisaCevrimMinimumSuHacmiOutput> {
  const fazla = Math.max(0, input.kazanMinGucu_kW - input.anlikYuk_kW);
  const enerji = fazla * input.minYanmaSuresi_dk * 60; // kJ
  const v = (enerji / (RHO_CP * input.sicaklikBandi_K)) * 1000; // L
  const yeterli = input.mevcutSuHacmi_L >= v;
  return {
    value: { gerekliSuHacmi_L: v },
    intermediates: {
      fazla_guc_kW: fazla,
      ek_enerji_kJ: enerji,
      mevcut_hacim_L: input.mevcutSuHacmi_L,
      eksik_hacim_L: Math.max(0, v - input.mevcutSuHacmi_L),
    },
    standardsUsed: [STD],
    verdict: fazla === 0
      ? { status: "uygun", note: "Anlık yük kazan minimum gücünü karşılıyor; kısa çevrim oluşmaz." }
      : yeterli
        ? { status: "uygun", note: "Mevcut su hacmi minimum yanma süresi için yeterli." }
        : { status: "uygunsuz", note: "Su hacmi yetersiz; denge kabı ekleyin veya modülasyon aralığı geniş kazan seçin." },
  };
}

export const kazanKisaCevrimMinimumSuHacmi: CalcModule<KazanKisaCevrimMinimumSuHacmiInput, KazanKisaCevrimMinimumSuHacmiOutput> = {
  id: "kazan-kisa-cevrim-minimum-su-hacmi",
  title: "Kazan Kısa Çevrim Önleme: Minimum Sistem Su Hacmi",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: kazanKisaCevrimMinimumSuHacmiInputSchema,
  compute,
};
