import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Aydınlatma düzgünlüğü (uniformite): Uo = Emin/Eort, Ud = Emin/Emaks (TS EN 12464-1 / EN 12464-1). Görev alanı için
// gerekli ortalama aydınlık ve asgari Uo ile karşılaştırılır (tipik görev alanı Uo ≥ 0,6; yakın çevre ≥ 0,4 — tablodan teyit edin).
export const aydinlatmaUniformiteKontroluInputSchema = z
  .object({
    eMin_lx: z.number().positive(),
    eOrt_lx: z.number().positive(),
    eMaks_lx: z.number().positive(),
    gerekliEort_lx: z.number().positive(),
    gerekliUo: z.number().gt(0).max(1),
  })
  .refine((v) => v.eMin_lx <= v.eOrt_lx && v.eOrt_lx <= v.eMaks_lx, {
    message: "Emin ≤ Eort ≤ Emaks olmalı",
  });
export type AydinlatmaUniformiteKontroluInput = z.infer<typeof aydinlatmaUniformiteKontroluInputSchema>;
export interface AydinlatmaUniformiteKontroluOutput {
  uniformite: number;
}

const STD = "TS EN 12464-1 (Işık ve aydınlatma — iç mekân çalışma yerleri); Uo gereksinimleri ilgili tablodan teyit edilmelidir";
const EPS = 1e-9;

function compute(i: AydinlatmaUniformiteKontroluInput): CalcResult<AydinlatmaUniformiteKontroluOutput> {
  const uo = i.eMin_lx / i.eOrt_lx;
  const ud = i.eMin_lx / i.eMaks_lx;
  const oranE = i.eOrt_lx / i.gerekliEort_lx;
  const oranU = uo / i.gerekliUo;
  const enKotu = Math.min(oranE, oranU);
  return {
    value: { uniformite: uo },
    intermediates: { Ud: ud, ortalamaOrani: oranE, uniformiteOrani: oranU },
    standardsUsed: [STD],
    verdict:
      enKotu >= 1 - EPS
        ? { status: "uygun", note: "Ortalama aydınlık ve düzgünlük gereksinimi sağlanıyor." }
        : enKotu >= 0.9
          ? { status: "sinirda", note: "Gereksinimin %10'u içinde eksik; armatür aralığı veya ışık akısı gözden geçirilmeli." }
          : { status: "uygunsuz", note: "Ortalama aydınlık veya düzgünlük gereksiniminin belirgin altında." },
  };
}

export const aydinlatmaUniformiteKontrolu: CalcModule<AydinlatmaUniformiteKontroluInput, AydinlatmaUniformiteKontroluOutput> = {
  id: "aydinlatma-uniformite-kontrolu",
  title: "Aydınlatma Düzgünlüğü (Uniformite) Kontrolü",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: aydinlatmaUniformiteKontroluInputSchema,
  compute,
};
