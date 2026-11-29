import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Düzgün yayılı yük altında tek açıklıklı kirişin plastik göçme yükü (mekanizma yöntemi): wu = k·Mp/L².
// Basit mesnetli k = 8; bir ucu ankastre, diğeri basit k = 2(3 + 2√2) ≈ 11,657; iki ucu ankastre k = 16. Mp = Wpl·fy/γM0.
export const celikKirisPlastikGocmeYukuInputSchema = z.object({
  wpl_cm3: z.number().positive(),
  fy_MPa: z.number().positive(),
  gammaM0: z.number().min(1).max(1.5),
  aciklik_m: z.number().positive(),
  mesnetTipi: z.enum(["basit", "ankastre_basit", "ankastre_ankastre"]),
});
export type CelikKirisPlastikGocmeYukuInput = z.infer<typeof celikKirisPlastikGocmeYukuInputSchema>;
export interface CelikKirisPlastikGocmeYukuOutput {
  gocmeYuku_kNm: number;
}

const STD = "Plastik analiz — mekanizma yöntemi (TS EN 1993-1-1 §5.6 plastik mafsal; kesit sınıf 1 ve yanal destek şartı)";
const K = { basit: 8, ankastre_basit: 2 * (3 + 2 * Math.SQRT2), ankastre_ankastre: 16 } as const;

function compute(i: CelikKirisPlastikGocmeYukuInput): CalcResult<CelikKirisPlastikGocmeYukuOutput> {
  const mp = (i.wpl_cm3 * 1e3 * i.fy_MPa) / i.gammaM0 / 1e6; // kNm
  const k = K[i.mesnetTipi];
  const w = (k * mp) / (i.aciklik_m * i.aciklik_m);
  return {
    value: { gocmeYuku_kNm: w },
    intermediates: { Mp_kNm: mp, k_katsayisi: k, toplamGocmeYuku_kN: w * i.aciklik_m },
    standardsUsed: [STD],
  };
}

export const celikKirisPlastikGocmeYuku: CalcModule<CelikKirisPlastikGocmeYukuInput, CelikKirisPlastikGocmeYukuOutput> = {
  id: "celik-kiris-plastik-gocme-yuku",
  title: "Çelik Kiriş Plastik Göçme Yükü",
  discipline: "insaat",
  standards: [STD],
  inputSchema: celikKirisPlastikGocmeYukuInputSchema,
  compute,
};
