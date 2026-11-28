import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// GES bağlantı noktasında şebeke gerilim yükselmesi: ΔU ≈ (P·R + Q·X)/U (hat gerilimi, trifaze), P enjekte aktif güç,
// Q reaktif güç (endüktif absorbe: negatif işaret girdi). Yüzde ΔU% = ΔU/U·100; izin verilen sınırla karşılaştırılır.
export const pvSebekeGerilimYukselmesiInputSchema = z.object({
  gesGucu_kW: z.number().positive(),
  gucFaktoru: z.number().gt(0).max(1),
  reaktifDavranis: z.enum(["birim", "endiktif"]),
  hatDirenci_ohm: z.number().min(0),
  hatReaktansi_ohm: z.number().min(0),
  sebekeGerilimi_V: z.number().positive(),
  izinVerilenYukselme_pct: z.number().positive(),
});
export type PvSebekeGerilimYukselmesiInput = z.infer<typeof pvSebekeGerilimYukselmesiInputSchema>;
export interface PvSebekeGerilimYukselmesiOutput {
  gerilimYukselmesi_pct: number;
}

const STD = "Yaklaşık gerilim farkı formülü (IEC 60038 nominal gerilimler); izin verilen yükselme şebeke işletmecisi yönetmeliğinden teyit edilmelidir";

function compute(input: PvSebekeGerilimYukselmesiInput): CalcResult<PvSebekeGerilimYukselmesiOutput> {
  const P = input.gesGucu_kW * 1000;
  const tanPhi = Math.sqrt(1 / (input.gucFaktoru * input.gucFaktoru) - 1);
  // Endüktif davranış: GES şebekeden reaktif çeker → Q negatif (gerilimi düşürür)
  const Q = input.reaktifDavranis === "endiktif" ? -P * tanPhi : 0;
  const dU = (P * input.hatDirenci_ohm + Q * input.hatReaktansi_ohm) / input.sebekeGerilimi_V;
  const pct = (dU / input.sebekeGerilimi_V) * 100;
  return {
    value: { gerilimYukselmesi_pct: pct },
    intermediates: { P_W: P, Q_VAr: Q, delta_U_V: dU, izin_pct: input.izinVerilenYukselme_pct },
    standardsUsed: [STD],
    verdict:
      pct <= input.izinVerilenYukselme_pct * 0.8 + 1e-9
        ? { status: "uygun", note: "Gerilim yükselmesi izin verilen sınırın rahat altında." }
        : pct <= input.izinVerilenYukselme_pct + 1e-9
          ? { status: "sinirda", note: "Yükselme sınıra yakın; kablo kesitini artırın veya reaktif güç kontrolü kullanın." }
          : { status: "uygunsuz", note: "Gerilim yükselmesi sınırı aşıyor; kesit/bağlantı noktası/Q(U) kontrolü gerekir." },
  };
}

export const pvSebekeGerilimYukselmesi: CalcModule<PvSebekeGerilimYukselmesiInput, PvSebekeGerilimYukselmesiOutput> = {
  id: "pv-sebeke-gerilim-yukselmesi",
  title: "GES Bağlantı Noktası Gerilim Yükselmesi",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: pvSebekeGerilimYukselmesiInputSchema,
  compute,
};
