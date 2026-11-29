import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Langelier Doygunluk İndeksi: LSI = pH − pHs, pHs = (9,3 + A + B) − (C + D);
// A = (log10 TDS − 1)/10, B = −13,12·log10(T[K]) + 34,55, C = log10(Ca²⁺ [mg/L CaCO3]) − 0,4, D = log10(alkalinite [mg/L CaCO3]).
// LSI > 0 kireç (CaCO3) çökelmesi eğilimi, LSI < 0 korozif/çözücü eğilim (Carrier/APHA yaklaşık formülü).
export const langelierDoygunlukIndeksiInputSchema = z.object({
  ph: z.number().min(4).max(12),
  tds_mgL: z.number().min(10),
  sicaklik_C: z.number().min(0).max(100),
  kalsiyumSertligi_mgL: z.number().min(1),
  alkalinite_mgL: z.number().min(1),
});
export type LangelierDoygunlukIndeksiInput = z.infer<typeof langelierDoygunlukIndeksiInputSchema>;
export interface LangelierDoygunlukIndeksiOutput {
  lsi: number;
}

const STD = "Langelier (1936) doygunluk indeksi; APHA Standard Methods 2330 yaklaşık formülü (ASTM D3739)";

function compute(i: LangelierDoygunlukIndeksiInput): CalcResult<LangelierDoygunlukIndeksiOutput> {
  const A = (Math.log10(i.tds_mgL) - 1) / 10;
  const B = -13.12 * Math.log10(i.sicaklik_C + 273.15) + 34.55;
  const C = Math.log10(i.kalsiyumSertligi_mgL) - 0.4;
  const D = Math.log10(i.alkalinite_mgL);
  const phs = 9.3 + A + B - (C + D);
  const lsi = i.ph - phs;
  return {
    value: { lsi },
    intermediates: { A, B, C, D, pHs: phs },
    standardsUsed: [STD],
    verdict:
      Math.abs(lsi) <= 0.5
        ? { status: "uygun", note: "Su dengeye yakın: belirgin kireçlenme veya korozyon eğilimi yok." }
        : Math.abs(lsi) <= 1
          ? { status: "sinirda", note: lsi > 0 ? "Hafif kireçlenme eğilimi; yumuşatma/dozajlama değerlendirin." : "Hafif korozif eğilim; pH/alkalinite düzeltmesi değerlendirin." }
          : { status: "uygunsuz", note: lsi > 0 ? "Güçlü kireçlenme eğilimi (kazan/eşanjör)." : "Güçlü korozif su; boru ve ekipman için inhibitör/pH düzeltmesi gerekir." },
  };
}

export const langelierDoygunlukIndeksi: CalcModule<LangelierDoygunlukIndeksiInput, LangelierDoygunlukIndeksiOutput> = {
  id: "langelier-doygunluk-indeksi",
  title: "Langelier Doygunluk İndeksi (Kireçlenme / Korozyon)",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: langelierDoygunlukIndeksiInputSchema,
  compute,
};
