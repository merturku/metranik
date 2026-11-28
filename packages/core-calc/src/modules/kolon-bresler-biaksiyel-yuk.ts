import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Çift eksenli eğilmeli kolon eksenel kapasitesi — Bresler karşılıklı yük yöntemi:
// 1/Pn = 1/Pnx + 1/Pny − 1/P0   (Pn ≥ 0,1·P0 için geçerli). Tasarım: Pu ≤ φ·Pn.
export const kolonBreslerBiaksiyelYukInputSchema = z.object({
  Pnx_kN: z.number().positive(),
  Pny_kN: z.number().positive(),
  P0_kN: z.number().positive(),
  Pu_kN: z.number().min(0),
  phi: z.number().min(0.5).max(1),
});
export type KolonBreslerBiaksiyelYukInput = z.infer<typeof kolonBreslerBiaksiyelYukInputSchema>;
export interface KolonBreslerBiaksiyelYukOutput {
  Pn_kN: number;
}

const STD = "Bresler (1960) karşılıklı yük yöntemi; ACI 318 R22 (biaksiyel eğilme)";

function compute(input: KolonBreslerBiaksiyelYukInput): CalcResult<KolonBreslerBiaksiyelYukOutput> {
  const inv = 1 / input.Pnx_kN + 1 / input.Pny_kN - 1 / input.P0_kN;
  if (inv <= 0) {
    return {
      value: { Pn_kN: input.P0_kN },
      intermediates: { not: "1/Pnx + 1/Pny − 1/P0 ≤ 0: girdiler tutarsız (Pnx, Pny ≤ P0 olmalı)" },
      standardsUsed: [STD],
      verdict: { status: "uygunsuz", note: "Girdiler tutarsız: Pnx ve Pny, P0'dan büyük olamaz." },
    };
  }
  const pn = Math.min(1 / inv, input.P0_kN);
  const gecerli = pn >= 0.1 * input.P0_kN;
  const kapasite = input.phi * pn;
  const oran = input.Pu_kN / kapasite;
  return {
    value: { Pn_kN: pn },
    intermediates: {
      tasarim_kapasitesi_kN: kapasite,
      kullanim_orani: oran,
      Pn_P0_orani: pn / input.P0_kN,
      yontem_gecerli: gecerli ? "evet" : "hayır (Pn < 0,1·P0)",
    },
    standardsUsed: [STD],
    verdict: !gecerli
      ? { status: "sinirda", note: "Pn < 0,1·P0: Bresler yöntemi bu aralıkta geçerli değil; eğilme ağırlıklı kesit için etkileşim diyagramı kullanın." }
      : oran <= 0.9
        ? { status: "uygun", note: "Pu ≤ φPn." }
        : oran <= 1
          ? { status: "sinirda", note: "Kullanım oranı %90'ın üzerinde." }
          : { status: "uygunsuz", note: "Pu > φPn." },
  };
}

export const kolonBreslerBiaksiyelYuk: CalcModule<KolonBreslerBiaksiyelYukInput, KolonBreslerBiaksiyelYukOutput> = {
  id: "kolon-bresler-biaksiyel-yuk",
  title: "Çift Eksenli Eğilmeli Kolon Kapasitesi (Bresler)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: kolonBreslerBiaksiyelYukInputSchema,
  compute,
};
