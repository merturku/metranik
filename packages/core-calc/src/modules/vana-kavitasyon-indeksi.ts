import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Vana kavitasyon indeksi: σ = (P1 − Pv)/(P1 − P2) (mutlak basınçlar). Tipik pratik eşikler (ISA-RP75.23 / IEC 60534-8-4 yaklaşımı):
// σ ≥ 2,5 kavitasyon yok; 1,5 ≤ σ < 2,5 hafif/aralıklı kavitasyon; σ < 1,5 hasar riski. Eşikler vana üreticisi verisiyle teyit edilmelidir.
export const vanaKavitasyonIndeksiInputSchema = z
  .object({
    girisBasinci_barAbs: z.number().positive(),
    cikisBasinci_barAbs: z.number().min(0),
    buharBasinci_barAbs: z.number().min(0),
  })
  .refine((v) => v.girisBasinci_barAbs > v.cikisBasinci_barAbs, { message: "Giriş basıncı çıkıştan büyük olmalı" })
  .refine((v) => v.girisBasinci_barAbs > v.buharBasinci_barAbs, { message: "Giriş basıncı buhar basıncından büyük olmalı" });
export type VanaKavitasyonIndeksiInput = z.infer<typeof vanaKavitasyonIndeksiInputSchema>;
export interface VanaKavitasyonIndeksiOutput {
  kavitasyonIndeksi: number;
}

const STD = "ISA-RP75.23 / IEC 60534-8-4 (kavitasyon indeksi σ); sınır değerleri üreticiden teyit edilmelidir";

function compute(i: VanaKavitasyonIndeksiInput): CalcResult<VanaKavitasyonIndeksiOutput> {
  const dp = i.girisBasinci_barAbs - i.cikisBasinci_barAbs;
  const sigma = (i.girisBasinci_barAbs - i.buharBasinci_barAbs) / dp;
  return {
    value: { kavitasyonIndeksi: sigma },
    intermediates: { basincDusumu_bar: dp, netBasinc_bar: i.girisBasinci_barAbs - i.buharBasinci_barAbs },
    standardsUsed: [STD],
    verdict:
      sigma >= 2.5
        ? { status: "uygun", note: "Kavitasyon beklenmez." }
        : sigma >= 1.5
          ? { status: "sinirda", note: "Hafif/aralıklı kavitasyon olabilir; gürültü ve erozyon için kademeli basınç düşümü veya kavitasyon önleyici trim düşünün." }
          : { status: "uygunsuz", note: "Hasar verici kavitasyon riski; basınç düşümünü bölün veya çıkış basıncını artırın." },
  };
}

export const vanaKavitasyonIndeksi: CalcModule<VanaKavitasyonIndeksiInput, VanaKavitasyonIndeksiOutput> = {
  id: "vana-kavitasyon-indeksi",
  title: "Vana Kavitasyon İndeksi Kontrolü",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: vanaKavitasyonIndeksiInputSchema,
  compute,
};
