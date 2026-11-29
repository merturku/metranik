import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Eksenel basınç + iki eksenli eğilme için tutucu doğrusal etkileşim: NEd/NRd + My,Ed/My,Rd + Mz,Ed/Mz,Rd ≤ 1.
// TS EN 1993-1-1 §6.3.3 (Ek A/B) yöntemlerine göre kij katsayıları ihmal edildiğinden sonuç güvenli taraftadır;
// NRd burkulma dayanımı, MRd yanal burulmalı burkulma dahil eğilme dayanımı olarak girilmelidir.
export const celikKolonEksenelEgilmeEtkilesimiInputSchema = z.object({
  nEd_kN: z.number().min(0),
  nRd_kN: z.number().positive(),
  myEd_kNm: z.number().min(0),
  myRd_kNm: z.number().positive(),
  mzEd_kNm: z.number().min(0),
  mzRd_kNm: z.number().positive(),
});
export type CelikKolonEksenelEgilmeEtkilesimiInput = z.infer<typeof celikKolonEksenelEgilmeEtkilesimiInputSchema>;
export interface CelikKolonEksenelEgilmeEtkilesimiOutput {
  etkilesimOrani: number;
}

const STD = "TS EN 1993-1-1 §6.3.3 (basit tutucu doğrusal etkileşim; Ek A/B kij katsayıları kullanılmaz)";

function compute(i: CelikKolonEksenelEgilmeEtkilesimiInput): CalcResult<CelikKolonEksenelEgilmeEtkilesimiOutput> {
  const a = i.nEd_kN / i.nRd_kN;
  const by = i.myEd_kNm / i.myRd_kNm;
  const bz = i.mzEd_kNm / i.mzRd_kNm;
  const toplam = a + by + bz;
  return {
    value: { etkilesimOrani: toplam },
    intermediates: { eksenelOran: a, myOrani: by, mzOrani: bz },
    standardsUsed: [STD],
    verdict:
      toplam <= 0.95
        ? { status: "uygun", note: "Doğrusal etkileşim koşulu sağlanıyor (tutucu yöntem)." }
        : toplam <= 1 + 1e-9
          ? { status: "sinirda", note: "Etkileşim sınıra çok yakın; Ek A/B ile ayrıntılı kontrol yapın." }
          : { status: "uygunsuz", note: "Tutucu etkileşim 1'i aşıyor; ayrıntılı Ek A/B kontrolü veya daha büyük kesit gerekir." },
  };
}

export const celikKolonEksenelEgilmeEtkilesimi: CalcModule<CelikKolonEksenelEgilmeEtkilesimiInput, CelikKolonEksenelEgilmeEtkilesimiOutput> = {
  id: "celik-kolon-eksenel-egilme-etkilesimi",
  title: "Çelik Kolon Eksenel + Eğilme Etkileşimi",
  discipline: "insaat",
  standards: [STD],
  inputSchema: celikKolonEksenelEgilmeEtkilesimiInputSchema,
  compute,
};
