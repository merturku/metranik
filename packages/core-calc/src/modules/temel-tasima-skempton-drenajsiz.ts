import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kohezyonlu zeminde drenajsız (kısa vadeli) temel taşıma gücü — Skempton (1951):
// qnet = cu·Nc,  Nc = 5(1 + 0,2·B/L)(1 + 0,2·D/B)  (D/B ≤ 2,5);  D/B > 2,5 → Nc = 7,5(1 + 0,2·B/L).
export const temelTasimaSkemptonDrenajsizInputSchema = z.object({
  cu_kPa: z.number().positive(),
  B_m: z.number().positive(),
  L_m: z.number().positive(),
  D_m: z.number().min(0),
  birimHacimAgirlik_kN_m3: z.number().min(0),
  guvenlikKatsayisi: z.number().min(1),
  uygulananBasinc_kPa: z.number().min(0),
}).refine((v) => v.L_m >= v.B_m, { message: "L ≥ B olmalı" });
export type TemelTasimaSkemptonDrenajsizInput = z.infer<typeof temelTasimaSkemptonDrenajsizInputSchema>;
export interface TemelTasimaSkemptonDrenajsizOutput {
  izinVerilenNetBasinc_kPa: number;
}

const STD = "Skempton (1951) φ = 0 taşıma gücü; TS EN 1997-1 Ek D (drenajsız) ile karşılaştırın";

function compute(input: TemelTasimaSkemptonDrenajsizInput): CalcResult<TemelTasimaSkemptonDrenajsizOutput> {
  const { B_m: B, L_m: L, D_m: D } = input;
  const oran = D / B;
  const Nc = oran <= 2.5 ? 5 * (1 + 0.2 * B / L) * (1 + 0.2 * oran) : 7.5 * (1 + 0.2 * B / L);
  const qnet = input.cu_kPa * Nc;
  const qbrut = qnet + input.birimHacimAgirlik_kN_m3 * D;
  const qizin = qnet / input.guvenlikKatsayisi;
  const netUyg = Math.max(0, input.uygulananBasinc_kPa - input.birimHacimAgirlik_kN_m3 * D);
  const oranKul = netUyg / qizin;
  return {
    value: { izinVerilenNetBasinc_kPa: qizin },
    intermediates: { Nc, net_taşıma_gücü_kPa: qnet, brut_taşıma_gücü_kPa: qbrut, kullanim_orani: oranKul },
    standardsUsed: [STD],
    verdict: oranKul <= 0.9
      ? { status: "uygun", note: "Uygulanan net basınç izin verilen değerin altında." }
      : oranKul <= 1
        ? { status: "sinirda", note: "Kullanım oranı %90'ın üzerinde." }
        : { status: "uygunsuz", note: "Uygulanan net basınç izin verilen net basıncı aşıyor." },
  };
}

export const temelTasimaSkemptonDrenajsiz: CalcModule<TemelTasimaSkemptonDrenajsizInput, TemelTasimaSkemptonDrenajsizOutput> = {
  id: "temel-tasima-skempton-drenajsiz",
  title: "Kohezyonlu Zeminde Drenajsız Temel Taşıma Gücü (Skempton)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: temelTasimaSkemptonDrenajsizInputSchema,
  compute,
};
