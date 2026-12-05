import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Doğal (termosifon) sirkülasyon basıncı: Δp = g·h·(ρdönüş − ρgidiş). Su yoğunluğu Tanaka (2001) bağıntısıyla.
// Pompasız/yerçekimi sistemlerinde veya pompa arızasında çalışabilirlik ön kontrolü; h ısıtıcı orta noktası ile
// radyatör (soğutucu) orta noktası arasındaki düşey mesafedir.
export const termosifonDolasimBasinciInputSchema = z
  .object({
    tgidis_C: z.number().min(1).max(100),
    tdonus_C: z.number().min(1).max(100),
    yukseklik_m: z.number().positive(),
  })
  .refine((v) => v.tgidis_C > v.tdonus_C, { message: "Gidiş sıcaklığı dönüş sıcaklığından büyük olmalı" });
export type TermosifonDolasimBasinciInput = z.infer<typeof termosifonDolasimBasinciInputSchema>;
export interface TermosifonDolasimBasinciOutput {
  dp_Pa: number;
}

const STD = "Doğal sirkülasyon Δp = g·h·Δρ; su yoğunluğu Tanaka vd. (2001)";
const G = 9.80665;

function rhoSu(t: number): number {
  return 999.97495 * (1 - ((t - 3.983035) ** 2 * (t + 301.797)) / (522528.9 * (t + 69.34881)));
}

function compute(i: TermosifonDolasimBasinciInput): CalcResult<TermosifonDolasimBasinciOutput> {
  const rg = rhoSu(i.tgidis_C);
  const rd = rhoSu(i.tdonus_C);
  const dp = G * i.yukseklik_m * (rd - rg);
  return {
    value: { dp_Pa: dp },
    intermediates: { rho_gidis_kgm3: rg, rho_donus_kgm3: rd, delta_rho_kgm3: rd - rg, dp_mmSS: dp / G },
    standardsUsed: [STD],
  };
}

export const termosifonDolasimBasinci: CalcModule<TermosifonDolasimBasinciInput, TermosifonDolasimBasinciOutput> = {
  id: "termosifon-dolasim-basinci",
  title: "Doğal (Termosifon) Sirkülasyon Basıncı",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: termosifonDolasimBasinciInputSchema,
  compute,
};
