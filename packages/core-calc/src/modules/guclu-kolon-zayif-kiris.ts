import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Güçlü kolon–zayıf kiriş kontrolü: düğüm noktasında kolon moment kapasiteleri toplamı
// ΣMr,kolon ≥ β·ΣMr,kiriş (β = 1,2). Kolonlar kirişlerden önce akmamalıdır.
export const gucluKolonZayifKirisInputSchema = z.object({
  MraKolonUst_kNm: z.number().nonnegative(),
  MraKolonAlt_kNm: z.number().nonnegative(),
  MriKiris1_kNm: z.number().positive(),
  MriKiris2_kNm: z.number().nonnegative(),
  beta: z.number().positive(),
});
export type GucluKolonZayifKirisInput = z.infer<typeof gucluKolonZayifKirisInputSchema>;
export interface GucluKolonZayifKirisOutput {
  oran: number;
}

const STD = "TBDY 2018 §7.3.4.1 (güçlü kolon–zayıf kiriş, β = 1,2; madde no ve katsayıyı yönetmelikten teyit edin)";

function compute(i: GucluKolonZayifKirisInput): CalcResult<GucluKolonZayifKirisOutput> {
  const toplamKolon = i.MraKolonUst_kNm + i.MraKolonAlt_kNm;
  const toplamKiris = i.MriKiris1_kNm + i.MriKiris2_kNm;
  const oran = toplamKolon / toplamKiris;
  return {
    value: { oran },
    intermediates: {
      toplamKolon_kNm: toplamKolon,
      toplamKiris_kNm: toplamKiris,
      gerekliKolon_kNm: i.beta * toplamKiris,
      gerekliOran: i.beta,
    },
    standardsUsed: [STD],
    verdict:
      oran >= i.beta
        ? { status: "uygun", note: "ΣMkolon ≥ β·ΣMkiriş sağlanıyor." }
        : { status: "uygunsuz", note: "Kolon moment kapasitesi yetersiz: kolon kirişten önce akabilir (yumuşak kat riski)." },
  };
}

export const gucluKolonZayifKiris: CalcModule<GucluKolonZayifKirisInput, GucluKolonZayifKirisOutput> = {
  id: "guclu-kolon-zayif-kiris",
  title: "Güçlü Kolon – Zayıf Kiriş Kontrolü",
  discipline: "insaat",
  standards: [STD],
  inputSchema: gucluKolonZayifKirisInputSchema,
  compute,
};
