import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// İki gG sigorta kademesi arasında seçicilik (selectivity): (1) nominal akım oranı In,üst/In,alt ≥ oran sınırı
// (yaygın pratik 1,6; üretici seçicilik tablosundan teyit edilir), (2) üst sigortanın ön-ark I²t değeri > alt sigortanın toplam çalışma I²t değeri.
export const sigortaSecicilikKontroluInputSchema = z.object({
  inUst_A: z.number().positive(),
  inAlt_A: z.number().positive(),
  oranSiniri: z.number().min(1).max(5),
  ustOnArkI2t_A2s: z.number().positive(),
  altToplamI2t_A2s: z.number().positive(),
});
export type SigortaSecicilikKontroluInput = z.infer<typeof sigortaSecicilikKontroluInputSchema>;
export interface SigortaSecicilikKontroluOutput {
  akimOrani: number;
}

const STD = "IEC 60269-2 (gG sigorta seçiciliği; oran ve I²t yöntemi)";

function compute(i: SigortaSecicilikKontroluInput): CalcResult<SigortaSecicilikKontroluOutput> {
  const oran = i.inUst_A / i.inAlt_A;
  const oranTamam = oran >= i.oranSiniri - 1e-9;
  const i2tTamam = i.ustOnArkI2t_A2s > i.altToplamI2t_A2s;
  const status = oranTamam && i2tTamam ? "uygun" : oranTamam || i2tTamam ? "sinirda" : "uygunsuz";
  const note =
    status === "uygun"
      ? "Hem akım oranı hem I²t koşulu sağlanıyor: kademeler seçici."
      : status === "sinirda"
        ? `Yalnız ${oranTamam ? "akım oranı" : "I²t"} koşulu sağlanıyor; üretici seçicilik tablosuyla doğrulayın.`
        : "Seçicilik koşullarının hiçbiri sağlanmıyor; üst sigorta alttan önce açabilir.";
  return {
    value: { akimOrani: oran },
    intermediates: { oranSiniri: i.oranSiniri, I2tOrani: i.ustOnArkI2t_A2s / i.altToplamI2t_A2s, oranKosulu: oranTamam ? "sağlanıyor" : "sağlanmıyor", I2tKosulu: i2tTamam ? "sağlanıyor" : "sağlanmıyor" },
    standardsUsed: [STD],
    verdict: { status, note },
  };
}

export const sigortaSecicilikKontrolu: CalcModule<SigortaSecicilikKontroluInput, SigortaSecicilikKontroluOutput> = {
  id: "sigorta-secicilik-kontrolu",
  title: "Sigorta Seçicilik (Selektivite) Kontrolü",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: sigortaSecicilikKontroluInputSchema,
  compute,
};
