import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kayma sürtünmesi (shear friction), ACI 318-19 §22.9: Vn = μ·Avf·fy, üst sınır min(0,2·f'c·Ac; (3,3 + 0,08·f'c)·Ac; 11·Ac) [N, mm, MPa].
// μ (normal ağırlıklı beton, λ = 1) Tablo 22.9.4.2: monolitik 1,4; kasıtlı pürüzlendirilmiş 1,0; pürüzsüz 0,6; çeliğe ankrajlı 0,7.
export const betonKaymaSurtunmesiAciInputSchema = z.object({
  fc_MPa: z.number().min(15).max(100),
  fy_MPa: z.number().positive().max(550),
  avf_mm2: z.number().positive(),
  ac_mm2: z.number().positive(),
  arayuzTipi: z.enum(["monolitik", "puruzlu", "puruzsuz", "celik"]),
  vu_kN: z.number().positive(),
});
export type BetonKaymaSurtunmesiAciInput = z.infer<typeof betonKaymaSurtunmesiAciInputSchema>;
export interface BetonKaymaSurtunmesiAciOutput {
  tasarimKapasitesi_kN: number;
}

const STD = "ACI 318-19 §22.9 (shear friction); TS 500 muadili için ilgili madde teyit edilmelidir";
const MU: Record<BetonKaymaSurtunmesiAciInput["arayuzTipi"], number> = { monolitik: 1.4, puruzlu: 1.0, puruzsuz: 0.6, celik: 0.7 };
const PHI = 0.75;

function compute(i: BetonKaymaSurtunmesiAciInput): CalcResult<BetonKaymaSurtunmesiAciOutput> {
  const mu = MU[i.arayuzTipi];
  const vnHam = mu * i.avf_mm2 * i.fy_MPa;
  const sinir = Math.min(0.2 * i.fc_MPa * i.ac_mm2, (3.3 + 0.08 * i.fc_MPa) * i.ac_mm2, 11 * i.ac_mm2);
  const vn = Math.min(vnHam, sinir);
  const kapasite = (PHI * vn) / 1000;
  const oran = i.vu_kN / kapasite;
  const avfGerekli = (i.vu_kN * 1000) / (PHI * mu * i.fy_MPa);
  return {
    value: { tasarimKapasitesi_kN: kapasite },
    intermediates: {
      mu,
      Vn_ham_kN: vnHam / 1000,
      Vn_ustSinir_kN: sinir / 1000,
      sinirBelirleyici: vnHam > sinir ? "evet" : "hayır",
      Avf_gerekli_mm2: avfGerekli,
      talepKapasiteOrani: oran,
    },
    standardsUsed: [STD],
    verdict:
      oran <= 0.9
        ? { status: "uygun", note: "Arayüz kayma kapasitesi talebi karşılıyor." }
        : oran <= 1
          ? { status: "sinirda", note: "Kapasite talebe çok yakın; donatıyı artırmayı düşünün." }
          : { status: "uygunsuz", note: "Kapasite yetersiz; Avf'yi artırın veya arayüzü pürüzlendirin (üst sınır belirleyiciyse kesiti büyütün)." },
  };
}

export const betonKaymaSurtunmesiAci: CalcModule<BetonKaymaSurtunmesiAciInput, BetonKaymaSurtunmesiAciOutput> = {
  id: "beton-kayma-surtunmesi-aci",
  title: "Kayma Sürtünmesi Kapasitesi (Shear Friction)",
  discipline: "insaat",
  standards: [STD],
  inputSchema: betonKaymaSurtunmesiAciInputSchema,
  compute,
};
