import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Sıcak yüzeyden ışınımla ısı kaybı: Q_rad = ε·σ·A·(Ts⁴ − Tçevre⁴) (Stefan-Boltzmann, Kelvin).
// Eşdeğer ışınım katsayısı h_rad = εσ(Ts² + Tç²)(Ts + Tç); taşınım h_c girdi → toplam Q = (h_rad + h_c)·A·ΔT.
export const yuzeyRadyasyonIsiKaybiInputSchema = z.object({
  yayicilik: z.number().min(0.01).max(1),
  alan_m2: z.number().positive(),
  yuzeySicakligi_C: z.number().min(-100),
  cevreSicakligi_C: z.number().min(-100),
  tasinimKatsayisi_W_m2K: z.number().min(0),
});
export type YuzeyRadyasyonIsiKaybiInput = z.infer<typeof yuzeyRadyasyonIsiKaybiInputSchema>;
export interface YuzeyRadyasyonIsiKaybiOutput {
  toplamIsiKaybi_W: number;
}

const STD = "Stefan-Boltzmann yasası (σ = 5,670374·10⁻⁸ W/m²K⁴); Incropera, Isı ve Kütle Transferi";
const SIGMA = 5.670374e-8;

function compute(input: YuzeyRadyasyonIsiKaybiInput): CalcResult<YuzeyRadyasyonIsiKaybiOutput> {
  const Ts = input.yuzeySicakligi_C + 273.15;
  const Tc = input.cevreSicakligi_C + 273.15;
  const qRad = input.yayicilik * SIGMA * input.alan_m2 * (Ts ** 4 - Tc ** 4);
  const hRad = input.yayicilik * SIGMA * (Ts * Ts + Tc * Tc) * (Ts + Tc);
  const dT = input.yuzeySicakligi_C - input.cevreSicakligi_C;
  const qConv = input.tasinimKatsayisi_W_m2K * input.alan_m2 * dT;
  const toplam = qRad + qConv;
  return {
    value: { toplamIsiKaybi_W: toplam },
    intermediates: {
      isinimla_kayip_W: qRad,
      tasinimla_kayip_W: qConv,
      h_isinim_W_m2K: hRad,
      isinim_payi: toplam !== 0 ? qRad / toplam : 0,
    },
    standardsUsed: [STD],
  };
}

export const yuzeyRadyasyonIsiKaybi: CalcModule<YuzeyRadyasyonIsiKaybiInput, YuzeyRadyasyonIsiKaybiOutput> = {
  id: "yuzey-radyasyon-isi-kaybi",
  title: "Yüzeyden Işınım (Radyasyon) ve Taşınımla Isı Kaybı",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: yuzeyRadyasyonIsiKaybiInputSchema,
  compute,
};
