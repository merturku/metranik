import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Isı pompalı su ısıtıcı (HPWH) ile elektrikli boylerin yıllık enerji/maliyet karşılaştırması.
// E_fayda = V·ρ·cp·ΔT; E_elektrik = E_fayda/η (rezistans) veya E_fayda/SCOP (ısı pompası).
export const evIsiPompaliSuIsiticiTasarrufuInputSchema = z.object({
  gunlukSuKullanimi_L: z.number().positive(),
  sebekeSuSicakligi_C: z.number(),
  hedefSicaklik_C: z.number(),
  rezistansVerimi: z.number().min(0.5).max(1),
  isiPompasiSCOP: z.number().min(1).max(8),
  elektrikFiyati_TL_kWh: z.number().min(0),
  ekYatirim_TL: z.number().min(0),
}).refine((v) => v.hedefSicaklik_C > v.sebekeSuSicakligi_C, { message: "Hedef sıcaklık şebeke suyundan yüksek olmalı" });
export type EvIsiPompaliSuIsiticiTasarrufuInput = z.infer<typeof evIsiPompaliSuIsiticiTasarrufuInputSchema>;
export interface EvIsiPompaliSuIsiticiTasarrufuOutput {
  yillikTasarruf_kWh: number;
}

const STD = "Enerji dengesi Q = m·cp·ΔT (standart yok); SCOP üreticiden / EN 16147";
const CP = 4.186; // kJ/(kg·K)

function compute(input: EvIsiPompaliSuIsiticiTasarrufuInput): CalcResult<EvIsiPompaliSuIsiticiTasarrufuOutput> {
  const dT = input.hedefSicaklik_C - input.sebekeSuSicakligi_C;
  const faydaGun = (input.gunlukSuKullanimi_L * CP * dT) / 3600; // kWh/gün (1 L ≈ 1 kg)
  const faydaYil = faydaGun * 365;
  const elYil = faydaYil / input.rezistansVerimi;
  const hpYil = faydaYil / input.isiPompasiSCOP;
  const tasarruf = elYil - hpYil;
  const tasarrufTL = tasarruf * input.elektrikFiyati_TL_kWh;
  const geriOdeme = tasarrufTL > 0 ? input.ekYatirim_TL / tasarrufTL : null;
  return {
    value: { yillikTasarruf_kWh: tasarruf },
    intermediates: {
      yillik_faydali_isi_kWh: faydaYil,
      rezistans_tuketimi_kWh: elYil,
      isi_pompasi_tuketimi_kWh: hpYil,
      yillik_tasarruf_TL: tasarrufTL,
      tasarruf_orani: elYil > 0 ? tasarruf / elYil : 0,
      geri_odeme_yil: geriOdeme === null ? "—" : geriOdeme,
    },
    standardsUsed: [STD],
    verdict: tasarruf <= 0
      ? { status: "uygunsuz", note: "SCOP rezistans veriminden düşük; ısı pompası tasarruf sağlamaz." }
      : geriOdeme !== null && geriOdeme > 10
        ? { status: "sinirda", note: "Geri ödeme 10 yıldan uzun." }
        : { status: "uygun", note: "Isı pompalı su ısıtıcı yıllık enerji tasarrufu sağlar." },
  };
}

export const evIsiPompaliSuIsiticiTasarrufu: CalcModule<EvIsiPompaliSuIsiticiTasarrufuInput, EvIsiPompaliSuIsiticiTasarrufuOutput> = {
  id: "ev-isi-pompali-su-isitici-tasarrufu",
  title: "Isı Pompalı Su Isıtıcı Tasarrufu (Elektrikli Boylere Göre)",
  discipline: "ev",
  standards: [STD],
  inputSchema: evIsiPompaliSuIsiticiTasarrufuInputSchema,
  compute,
};
