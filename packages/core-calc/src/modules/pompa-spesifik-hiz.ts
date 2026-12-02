import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Pompa özgül (spesifik) hızı: Ns = n·√Q / H^0,75 (n dev/dk, Q m³/s, H m). ABD birimi (gpm, ft) için Ns_US ≈ 51,65·Ns_SI.
// Çark tipi sınıflaması Ns_US aralıklarıyla yapılır (radyal / karma / eksenel): tipik kitap aralıkları, üreticiden teyit edin.
export const pompaSpesifikHizInputSchema = z.object({
  devir_rpm: z.number().positive(),
  debi_m3s: z.number().positive(),
  head_m: z.number().positive(),
});
export type PompaSpesifikHizInput = z.infer<typeof pompaSpesifikHizInputSchema>;
export interface PompaSpesifikHizOutput {
  Ns_SI: number;
}

const STD = "Pompa özgül hızı Ns = n√Q/H^0,75 (Stepanoff; HI/ISO 9906 tanımlı çalışma noktası için)";
const GPM_M3S = 6.30902e-5;
const FT_M = 0.3048;

function compute(i: PompaSpesifikHizInput): CalcResult<PompaSpesifikHizOutput> {
  const nsSI = (i.devir_rpm * Math.sqrt(i.debi_m3s)) / i.head_m ** 0.75;
  const nsUS = (i.devir_rpm * Math.sqrt(i.debi_m3s / GPM_M3S)) / (i.head_m / FT_M) ** 0.75;
  const tip = nsUS < 4000 ? "Radyal (santrifüj)" : nsUS < 9000 ? "Karma akışlı (Francis tipi)" : "Eksenel (pervane tipi)";
  return {
    value: { Ns_SI: nsSI },
    intermediates: { Ns_US: nsUS, cark_tipi: tip },
    standardsUsed: [STD],
  };
}

export const pompaSpesifikHiz: CalcModule<PompaSpesifikHizInput, PompaSpesifikHizOutput> = {
  id: "pompa-spesifik-hiz",
  title: "Pompa Özgül (Spesifik) Hızı ve Çark Tipi",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: pompaSpesifikHizInputSchema,
  compute,
};
