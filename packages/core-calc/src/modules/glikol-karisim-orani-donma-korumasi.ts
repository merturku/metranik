import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Etilen glikol–su karışımı: istenen donma koruma sıcaklığı için hacimce glikol oranı (donma noktası tablosunun
// doğrusal enterpolasyonu) ve sistem hacmine göre gereken glikol miktarı.
export const glikolKarisimOraniDonmaKorumasiInputSchema = z.object({
  minTasarimSicakligi_C: z.number().max(0).min(-60),
  guvenlikPayi_K: z.number().min(0).max(20),
  sistemHacmi_L: z.number().positive(),
});
export type GlikolKarisimOraniDonmaKorumasiInput = z.infer<typeof glikolKarisimOraniDonmaKorumasiInputSchema>;
export interface GlikolKarisimOraniDonmaKorumasiOutput {
  glikolOrani_pct: number | null;
}

const STD = "ASHRAE Handbook – Fundamentals (Thermophysical Properties of Secondary Coolants): etilen glikol donma noktaları (tablo değerleri teyit edilmelidir)";
// Hacimce % etilen glikol → donma noktası °C (ASHRAE/üretici tabloları, yaklaşık).
const TABLO: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [10, -3.3],
  [20, -7.8],
  [30, -13.9],
  [40, -22.2],
  [50, -33.9],
];

function oranBul(gerekliDonma: number): number | null {
  if (gerekliDonma >= 0) return 0;
  for (let i = 1; i < TABLO.length; i++) {
    const a = TABLO[i - 1]!;
    const b = TABLO[i]!;
    if (gerekliDonma >= b[1]) {
      return a[0] + ((b[0] - a[0]) * (gerekliDonma - a[1])) / (b[1] - a[1]);
    }
  }
  return null;
}

function compute(input: GlikolKarisimOraniDonmaKorumasiInput): CalcResult<GlikolKarisimOraniDonmaKorumasiOutput> {
  const gerekli = input.minTasarimSicakligi_C - input.guvenlikPayi_K;
  const oran = oranBul(gerekli);
  const glikolL = oran === null ? null : (oran / 100) * input.sistemHacmi_L;
  return {
    value: { glikolOrani_pct: oran },
    intermediates: {
      gerekli_donma_noktasi_C: gerekli,
      glikol_hacmi_L: glikolL ?? "—",
      su_hacmi_L: glikolL === null ? "—" : input.sistemHacmi_L - glikolL,
    },
    standardsUsed: [STD],
    verdict:
      oran === null
        ? { status: "uygunsuz", note: "Gerekli donma noktası %50 karışımın altında; bu tabloyla çözülemez (üretici verisi gerekir)." }
        : oran > 40
          ? { status: "sinirda", note: "Yüksek glikol oranı: ısı transferi ve pompalama gücü belirgin kötüleşir; yeniden değerlendirin." }
          : { status: "uygun", note: "Karışım oranı makul; viskozite/ısı transferi düzeltmelerini ayrıca dikkate alın." },
  };
}

export const glikolKarisimOraniDonmaKorumasi: CalcModule<GlikolKarisimOraniDonmaKorumasiInput, GlikolKarisimOraniDonmaKorumasiOutput> = {
  id: "glikol-karisim-orani-donma-korumasi",
  title: "Glikol Karışım Oranı (Donma Koruması)",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: glikolKarisimOraniDonmaKorumasiInputSchema,
  compute,
};
