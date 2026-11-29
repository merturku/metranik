import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Çelik elemanın yangında kritik sıcaklığı (TS EN 1993-1-2 §4.2.4, düzgün sıcaklık dağılımı, yanal burulmalı burkulma/narinlik
// etkisi olmayan çekme/basınç/eğilme elemanları): θa,cr = 39,19·ln[1/(0,9674·μ0^3,833) − 1] + 482, μ0 = Efi,d/Rfi,d,0.
export const celikKritikSicaklikYanginInputSchema = z.object({
  yangindaTasarimEtkisi_kN: z.number().positive(),
  yanginAnindaBaslangicDayanimi_kN: z.number().positive(),
  elemanSicakligi_C: z.number().min(20).max(1200),
});
export type CelikKritikSicaklikYanginInput = z.infer<typeof celikKritikSicaklikYanginInputSchema>;
export interface CelikKritikSicaklikYanginOutput {
  kritikSicaklik_C: number | null;
}

const STD = "TS EN 1993-1-2 §4.2.4 (kritik sıcaklık, Denklem 4.22); Ulusal Ek ve eleman sınıfı koşulları teyit edilmelidir";

function compute(i: CelikKritikSicaklikYanginInput): CalcResult<CelikKritikSicaklikYanginOutput> {
  const mu0 = i.yangindaTasarimEtkisi_kN / i.yanginAnindaBaslangicDayanimi_kN;
  const ic = 1 / (0.9674 * Math.pow(mu0, 3.833)) - 1;
  if (mu0 > 1 || ic <= 0) {
    return {
      value: { kritikSicaklik_C: null },
      intermediates: { kullanimDerecesi_mu0: mu0 },
      standardsUsed: [STD],
      verdict: { status: "uygunsuz", note: "Kullanım derecesi μ0 > 1: eleman normal sıcaklıkta bile yangın yükünü taşıyamaz." },
    };
  }
  const tcr = 39.19 * Math.log(ic) + 482;
  const oran = i.elemanSicakligi_C / tcr;
  return {
    value: { kritikSicaklik_C: tcr },
    intermediates: { kullanimDerecesi_mu0: mu0, elemanSicakligiOrani: oran },
    standardsUsed: [STD],
    verdict:
      i.elemanSicakligi_C <= tcr * 0.9
        ? { status: "uygun", note: "Eleman sıcaklığı kritik sıcaklığın rahat altında." }
        : i.elemanSicakligi_C <= tcr
          ? { status: "sinirda", note: "Eleman sıcaklığı kritik sıcaklığa yakın; yangından koruma kalınlığını artırın." }
          : { status: "uygunsuz", note: "Eleman sıcaklığı kritik sıcaklığı aşıyor; yangından koruma gerekir." },
  };
}

export const celikKritikSicaklikYangin: CalcModule<CelikKritikSicaklikYanginInput, CelikKritikSicaklikYanginOutput> = {
  id: "celik-kritik-sicaklik-yangin",
  title: "Çelik Elemanın Yangında Kritik Sıcaklığı",
  discipline: "insaat",
  standards: [STD],
  inputSchema: celikKritikSicaklikYanginInputSchema,
  compute,
};
