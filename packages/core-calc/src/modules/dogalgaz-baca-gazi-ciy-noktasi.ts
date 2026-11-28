import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Doğalgaz (CH4) baca gazında su buharı çiy noktası: yaş baca gazı = 1 + 9,524·λ (Nm³/Nm³), H2O = 2.
// pw = x_H2O·P; çiy noktası Magnus ters bağıntısı (a = 17,62, b = 243,12 °C, pw hPa). Dönüş suyu çiy noktasının altındaysa yoğuşma olur.
export const dogalgazBacaGaziCiyNoktasiInputSchema = z.object({
  fazlaHavaKatsayisi: z.number().min(1).max(5),
  atmosferBasinci_kPa: z.number().min(50).max(110),
  kazanDonusSuyuSicakligi_C: z.number().min(0).max(120),
});
export type DogalgazBacaGaziCiyNoktasiInput = z.infer<typeof dogalgazBacaGaziCiyNoktasiInputSchema>;
export interface DogalgazBacaGaziCiyNoktasiOutput {
  ciyNoktasi_C: number;
}

const STD = "Stokiyometrik yanma (CH4 + 2O2) ve Magnus bağıntısı; yoğuşmalı kazan çiy noktası pratiği (EN 15502 ile uyumlu yaklaşım)";

function compute(input: DogalgazBacaGaziCiyNoktasiInput): CalcResult<DogalgazBacaGaziCiyNoktasiOutput> {
  const lam = input.fazlaHavaKatsayisi;
  const yasGaz = 1 + 9.524 * lam; // Nm³/Nm³ yakıt
  const x = 2 / yasGaz;
  const pw_hPa = x * input.atmosferBasinci_kPa * 10;
  const g = Math.log(pw_hPa / 6.112);
  const td = (243.12 * g) / (17.62 - g);
  const yogusma = input.kazanDonusSuyuSicakligi_C < td;
  return {
    value: { ciyNoktasi_C: td },
    intermediates: {
      yas_baca_gazi_Nm3: yasGaz,
      su_buhari_mol_orani: x,
      su_buhari_kismi_basinci_kPa: pw_hPa / 10,
      donus_suyu_C: input.kazanDonusSuyuSicakligi_C,
    },
    standardsUsed: [STD],
    verdict: yogusma
      ? { status: "uygun", note: "Dönüş suyu çiy noktasının altında: yoğuşma olur (yoğuşmalı kazan; baca ve yoğuşma suyu tahliyesi uygun olmalı)." }
      : { status: "sinirda", note: "Dönüş suyu çiy noktasının üstünde: yoğuşma beklenmez; yoğuşmalı verim kazancı sağlanmaz." },
  };
}

export const dogalgazBacaGaziCiyNoktasi: CalcModule<DogalgazBacaGaziCiyNoktasiInput, DogalgazBacaGaziCiyNoktasiOutput> = {
  id: "dogalgaz-baca-gazi-ciy-noktasi",
  title: "Doğalgaz Baca Gazı Çiy Noktası",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: dogalgazBacaGaziCiyNoktasiInputSchema,
  compute,
};
