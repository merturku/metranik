import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kollektör anlık verim eğrisi (ISO 9806): η = η0 − a1·(Tm − Ta)/G − a2·(Tm − Ta)²/G.
// η0, a1, a2 kollektör test raporundan alınır (modül tablo gömmez).
export const gunesKollektoruVerimEgrisiInputSchema = z.object({
  eta0: z.number().min(0.3).max(1),
  a1_W_m2K: z.number().min(0),
  a2_W_m2K2: z.number().min(0),
  ortalamaAkiskanSicakligi_C: z.number(),
  ortamSicakligi_C: z.number(),
  isinim_W_m2: z.number().positive(),
});
export type GunesKollektoruVerimEgrisiInput = z.infer<typeof gunesKollektoruVerimEgrisiInputSchema>;
export interface GunesKollektoruVerimEgrisiOutput {
  verim: number;
}

const STD = "ISO 9806 (EN 12975-2) kollektör verim denklemi";

function compute(input: GunesKollektoruVerimEgrisiInput): CalcResult<GunesKollektoruVerimEgrisiOutput> {
  const { eta0, a1_W_m2K: a1, a2_W_m2K2: a2, isinim_W_m2: G } = input;
  const dT = input.ortalamaAkiskanSicakligi_C - input.ortamSicakligi_C;
  const eta = eta0 - (a1 * dT) / G - (a2 * dT * dT) / G;
  const etaPos = Math.max(0, eta);
  // η = 0 (durgunluk) için ΔT: a2·x² + a1·x − η0·G = 0
  const xStag = a2 > 0 ? (-a1 + Math.sqrt(a1 * a1 + 4 * a2 * eta0 * G)) / (2 * a2) : a1 > 0 ? (eta0 * G) / a1 : Infinity;
  return {
    value: { verim: etaPos },
    intermediates: {
      sicaklik_farki_K: dT,
      ham_verim: eta,
      faydali_isi_W_m2: etaPos * G,
      durgunluk_sicaklik_farki_K: xStag,
    },
    standardsUsed: [STD],
    verdict: eta <= 0
      ? { status: "uygunsuz", note: "Bu koşulda kollektör faydalı ısı vermez (η ≤ 0)." }
      : eta < 0.3
        ? { status: "sinirda", note: "Verim düşük (< %30); işletme sıcaklığını düşürmeyi düşünün." }
        : { status: "uygun", note: "Verim kabul edilebilir." },
  };
}

export const gunesKollektoruVerimEgrisi: CalcModule<GunesKollektoruVerimEgrisiInput, GunesKollektoruVerimEgrisiOutput> = {
  id: "gunes-kollektoru-verim-egrisi",
  title: "Güneş Kollektörü Verim Eğrisi",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: gunesKollektoruVerimEgrisiInputSchema,
  compute,
};
