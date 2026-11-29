import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kiriş genişliğinde tek sıra boyuna donatının net aralık kontrolü (TS EN 1992-1-1 §8.2):
// smin = max(k1·φ; dg + k2; 20 mm), k1 = 1, k2 = 5 mm (önerilen değerler). Net aralık = (b − 2(c + φw) − n·φ)/(n − 1).
export const kiristeDonatiNetAralikKontroluInputSchema = z.object({
  b_mm: z.number().positive(),
  pasPayi_mm: z.number().positive(),
  etriyeCapi_mm: z.number().positive(),
  donatiCapi_mm: z.number().positive(),
  adet: z.number().int().min(2).max(20),
  agregaDmax_mm: z.number().positive(),
});
export type KiristeDonatiNetAralikKontroluInput = z.infer<typeof kiristeDonatiNetAralikKontroluInputSchema>;
export interface KiristeDonatiNetAralikKontroluOutput {
  netAralik_mm: number;
}

const STD = "TS EN 1992-1-1 §8.2 (donatı aralıkları; k1 = 1, k2 = 5 mm — ulusal ek teyit edilmeli)";

function compute(i: KiristeDonatiNetAralikKontroluInput): CalcResult<KiristeDonatiNetAralikKontroluOutput> {
  const yanKenar = 2 * (i.pasPayi_mm + i.etriyeCapi_mm);
  const kullanilabilir = i.b_mm - yanKenar; // donatıların ve aralarındaki boşlukların sığacağı genişlik
  const net = (kullanilabilir - i.adet * i.donatiCapi_mm) / (i.adet - 1);
  const smin = Math.max(i.donatiCapi_mm, i.agregaDmax_mm + 5, 20);
  const gerekliB = yanKenar + i.adet * i.donatiCapi_mm + (i.adet - 1) * smin;
  const maksAdet = Math.floor((kullanilabilir + smin) / (i.donatiCapi_mm + smin));
  const uygun = net >= smin - 1e-9;
  return {
    value: { netAralik_mm: net },
    intermediates: { minNetAralik_mm: smin, gerekliKirisGenisligi_mm: gerekliB, tekSiraMaksAdet: maksAdet },
    standardsUsed: [STD],
    verdict: uygun
      ? { status: "uygun", note: "Net donatı aralığı asgari değeri sağlıyor." }
      : { status: "uygunsuz", note: `Net aralık asgarinin altında; kiriş genişliğini ≥ ${gerekliB.toFixed(0)} mm yapın, çapı küçültün veya iki sıra donatı kullanın.` },
  };
}

export const kiristeDonatiNetAralikKontrolu: CalcModule<KiristeDonatiNetAralikKontroluInput, KiristeDonatiNetAralikKontroluOutput> = {
  id: "kiriste-donati-net-aralik-kontrolu",
  title: "Kirişte Donatı Net Aralık Kontrolü",
  discipline: "insaat",
  standards: [STD],
  inputSchema: kiristeDonatiNetAralikKontroluInputSchema,
  compute,
};
