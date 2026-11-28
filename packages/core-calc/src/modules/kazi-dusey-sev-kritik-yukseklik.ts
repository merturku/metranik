import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kohezyonlu zeminde desteksiz dik kazı kritik yüksekliği (Terzaghi/Rankine, çekme çatlağı dahil):
// Hc = (4c/γ)·tan(45° + φ/2);  güvenli yükseklik Hg = Hc/FS.
export const kaziDuseySevKritikYukseklikInputSchema = z.object({
  kohezyon_kPa: z.number().min(0),
  icsurtunmeAcisi_derece: z.number().min(0).max(45),
  birimHacimAgirlik_kN_m3: z.number().positive(),
  guvenlikKatsayisi: z.number().min(1),
  planlananKaziDerinligi_m: z.number().min(0),
});
export type KaziDuseySevKritikYukseklikInput = z.infer<typeof kaziDuseySevKritikYukseklikInputSchema>;
export interface KaziDuseySevKritikYukseklikOutput {
  kritikYukseklik_m: number;
}

const STD = "Terzaghi (1943) / Rankine aktif basınç; Das, Principles of Foundation Engineering";

function compute(input: KaziDuseySevKritikYukseklikInput): CalcResult<KaziDuseySevKritikYukseklikOutput> {
  const phi = (input.icsurtunmeAcisi_derece * Math.PI) / 180;
  const hc = ((4 * input.kohezyon_kPa) / input.birimHacimAgirlik_kN_m3) * Math.tan(Math.PI / 4 + phi / 2);
  const hg = hc / input.guvenlikKatsayisi;
  const cekmeCatlagi = (2 * input.kohezyon_kPa) / input.birimHacimAgirlik_kN_m3 * Math.tan(Math.PI / 4 + phi / 2);
  return {
    value: { kritikYukseklik_m: hc },
    intermediates: {
      guvenli_yukseklik_m: hg,
      cekme_catlagi_derinligi_m: cekmeCatlagi,
      fiili_guvenlik_katsayisi: input.planlananKaziDerinligi_m > 0 ? hc / input.planlananKaziDerinligi_m : "—",
    },
    standardsUsed: [STD],
    verdict: input.planlananKaziDerinligi_m <= hg
      ? { status: "uygun", note: "Planlanan derinlik güvenli yüksekliğin altında; yine de yüzey suyu ve sürşarj kontrolü gerekir." }
      : input.planlananKaziDerinligi_m < hc
        ? { status: "sinirda", note: "Kritik yüksekliğin altında ama istenen güvenlik katsayısı sağlanmıyor; şev veya iksa düşünün." }
        : { status: "uygunsuz", note: "Planlanan derinlik kritik yüksekliği aşıyor; iksa veya şevli kazı gerekir." },
  };
}

export const kaziDuseySevKritikYukseklik: CalcModule<KaziDuseySevKritikYukseklikInput, KaziDuseySevKritikYukseklikOutput> = {
  id: "kazi-dusey-sev-kritik-yukseklik",
  title: "Desteksiz Dik Kazı Kritik Yüksekliği",
  discipline: "insaat",
  standards: [STD],
  inputSchema: kaziDuseySevKritikYukseklikInputSchema,
  compute,
};
