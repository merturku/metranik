import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Gömülü boru ısı kaybı (silindir–yarı sonsuz ortam şekil faktörü): q' = 2π·k·(Ts − Tg)/ln(4z/D), z ≥ D (Incropera Tablo 4.1).
export const gomuluBoruIsiKaybiInputSchema = z.object({
  toprakIletkenligi_W_mK: z.number().positive(),
  boruDisCapi_m: z.number().positive(),
  merkezDerinligi_m: z.number().positive(),
  boruYuzeySicakligi_C: z.number(),
  zeminSicakligi_C: z.number(),
  boruUzunlugu_m: z.number().positive(),
}).refine((v) => v.merkezDerinligi_m >= v.boruDisCapi_m, { message: "Merkez derinliği ≥ dış çap olmalı (z ≥ D)" });
export type GomuluBoruIsiKaybiInput = z.infer<typeof gomuluBoruIsiKaybiInputSchema>;
export interface GomuluBoruIsiKaybiOutput {
  toplamIsiKaybi_W: number;
}

const STD = "Isı iletimi şekil faktörü, Incropera Tablo 4.1 (gömülü yatay silindir)";

function compute(input: GomuluBoruIsiKaybiInput): CalcResult<GomuluBoruIsiKaybiOutput> {
  const S = (2 * Math.PI) / Math.log((4 * input.merkezDerinligi_m) / input.boruDisCapi_m); // m başına şekil faktörü
  const dT = input.boruYuzeySicakligi_C - input.zeminSicakligi_C;
  const q = input.toprakIletkenligi_W_mK * S * dT;
  return {
    value: { toplamIsiKaybi_W: q * input.boruUzunlugu_m },
    intermediates: { sekil_faktoru_per_m: S, birim_boy_kayip_W_m: q, sicaklik_farki_K: dT },
    standardsUsed: [STD],
  };
}

export const gomuluBoruIsiKaybi: CalcModule<GomuluBoruIsiKaybiInput, GomuluBoruIsiKaybiOutput> = {
  id: "gomulu-boru-isi-kaybi",
  title: "Gömülü (Toprak Altı) Boru Isı Kaybı",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: gomuluBoruIsiKaybiInputSchema,
  compute,
};
