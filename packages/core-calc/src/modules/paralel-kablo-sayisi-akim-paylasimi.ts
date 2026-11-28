import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Paralel kablo sayısı: n = ⌈Ib / (Iz·kgrup)⌉ (aynı kesit, aynı uzunluk, aynı döşeme; IEC 60364-5-52 §523.7).
// Kablo başına akım Ib/n eşit paylaşım varsayımıyla; n ≥ 2 paralel iletkenlerde akım dengesi için aynı tip/uzunluk şart.
export const paralelKabloSayisiAkimPaylasimiInputSchema = z.object({
  tasarimAkimi_A: z.number().positive(),
  tekKabloAkimKapasitesi_A: z.number().positive(),
  gruplamaKatsayisi: z.number().min(0.2).max(1),
});
export type ParalelKabloSayisiAkimPaylasimiInput = z.infer<typeof paralelKabloSayisiAkimPaylasimiInputSchema>;
export interface ParalelKabloSayisiAkimPaylasimiOutput {
  paralelKabloSayisi: number;
}

const STD = "IEC 60364-5-52 §523.7 (paralel iletkenler)";

function compute(input: ParalelKabloSayisiAkimPaylasimiInput): CalcResult<ParalelKabloSayisiAkimPaylasimiOutput> {
  const izEtkin = input.tekKabloAkimKapasitesi_A * input.gruplamaKatsayisi;
  const n = Math.max(1, Math.ceil(input.tasarimAkimi_A / izEtkin - 1e-9));
  const kabloBasi = input.tasarimAkimi_A / n;
  return {
    value: { paralelKabloSayisi: n },
    intermediates: {
      etkin_kapasite_A: izEtkin,
      kablo_basina_akim_A: kabloBasi,
      yuklenme_orani: kabloBasi / izEtkin,
      toplam_kapasite_A: n * izEtkin,
    },
    standardsUsed: [STD],
    verdict: n > 4
      ? { status: "sinirda", note: "4'ten fazla paralel kablo akım dengesizliği riski taşır; bara/busway veya daha büyük kesit değerlendirin." }
      : { status: "uygun", note: n === 1 ? "Tek kablo yeterli." : "Kablolar aynı kesit, tip ve uzunlukta olmalı." },
  };
}

export const paralelKabloSayisiAkimPaylasimi: CalcModule<ParalelKabloSayisiAkimPaylasimiInput, ParalelKabloSayisiAkimPaylasimiOutput> = {
  id: "paralel-kablo-sayisi-akim-paylasimi",
  title: "Paralel Kablo Sayısı ve Akım Paylaşımı",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: paralelKabloSayisiAkimPaylasimiInputSchema,
  compute,
};
