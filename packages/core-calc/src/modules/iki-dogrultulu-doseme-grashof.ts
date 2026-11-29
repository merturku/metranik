import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Dört kenarı basit mesnetli dikdörtgen döşemede Grashof yük dağılımı: iki doğrultudaki orta sehimler eşitlenir.
// qx = q·ly⁴/(lx⁴+ly⁴), qy = q − qx, Mx = qx·lx²/8, My = qy·ly²/8. Burulma etkisi ihmal edilir (güvenli taraf, Marcus düzeltmesi yok).
export const ikiDogrultuluDosemeGrashofInputSchema = z
  .object({
    lx_m: z.number().positive(),
    ly_m: z.number().positive(),
    q_kNm2: z.number().positive(),
  })
  .refine((v) => v.ly_m >= v.lx_m, { message: "Uzun kenar ly, kısa kenar lx'ten küçük olamaz" });
export type IkiDogrultuluDosemeGrashofInput = z.infer<typeof ikiDogrultuluDosemeGrashofInputSchema>;
export interface IkiDogrultuluDosemeGrashofOutput {
  Mx_kNm: number;
}

const STD = "Grashof yük dağılımı (klasik plak yaklaşımı; TS 500 §11.3 iki doğrultulu döşeme sınırı ly/lx ≤ 2)";

function compute(i: IkiDogrultuluDosemeGrashofInput): CalcResult<IkiDogrultuluDosemeGrashofOutput> {
  const lx4 = i.lx_m ** 4;
  const ly4 = i.ly_m ** 4;
  const qx = (i.q_kNm2 * ly4) / (lx4 + ly4);
  const qy = i.q_kNm2 - qx;
  const mx = (qx * i.lx_m ** 2) / 8;
  const my = (qy * i.ly_m ** 2) / 8;
  const oran = i.ly_m / i.lx_m;
  return {
    value: { Mx_kNm: mx },
    intermediates: { qx_kNm2: qx, qy_kNm2: qy, My_kNm: my, ly_lx: oran },
    standardsUsed: [STD],
    verdict:
      oran <= 2
        ? { status: "uygun", note: "ly/lx ≤ 2: döşeme iki doğrultuda çalışır, hesap geçerli." }
        : { status: "sinirda", note: "ly/lx > 2: döşeme pratikte tek doğrultulu çalışır; kısa doğrultuyu tek yönlü hesaplayın." },
  };
}

export const ikiDogrultuluDosemeGrashof: CalcModule<IkiDogrultuluDosemeGrashofInput, IkiDogrultuluDosemeGrashofOutput> = {
  id: "iki-dogrultulu-doseme-grashof",
  title: "İki Doğrultulu Döşeme Yük Dağılımı (Grashof)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: ikiDogrultuluDosemeGrashofInputSchema,
  compute,
};
