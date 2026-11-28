import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Jeneratörle motor kalkışında gerilim çökmesi: Zg = x''d·U²/Sg, Zm = U²/Sst → çökme = Zg/(Zg + Zm) = x''d·Sst/(Sg + x''d·Sst).
// Sst = (Pm/(η·cosφ))·(Ist/In)  (kalkış görünür gücü).
export const jeneratorMotorKalkisGerilimCokmesiInputSchema = z.object({
  jeneratorGucu_kVA: z.number().positive(),
  gecici_reaktans_xd2_pu: z.number().min(0.05).max(0.5),
  motorGucu_kW: z.number().positive(),
  motorVerimi: z.number().min(0.5).max(1),
  motorCosfi: z.number().min(0.3).max(1),
  kalkisAkimOrani: z.number().min(2).max(10),
  izinVerilenCokme_yuzde: z.number().positive().max(50),
});
export type JeneratorMotorKalkisGerilimCokmesiInput = z.infer<typeof jeneratorMotorKalkisGerilimCokmesiInputSchema>;
export interface JeneratorMotorKalkisGerilimCokmesiOutput {
  gerilimCokmesi_yuzde: number;
}

const STD = "Empedans bölücü modeli; IEC 60034-1 / ISO 8528-5 (jeneratör geçici davranışı), yük alma için üretici verisi";

function compute(input: JeneratorMotorKalkisGerilimCokmesiInput): CalcResult<JeneratorMotorKalkisGerilimCokmesiOutput> {
  const sCalisma = input.motorGucu_kW / (input.motorVerimi * input.motorCosfi);
  const sKalkis = sCalisma * input.kalkisAkimOrani;
  const x = input.gecici_reaktans_xd2_pu;
  const cokme = (x * sKalkis) / (input.jeneratorGucu_kVA + x * sKalkis);
  const yuzde = cokme * 100;
  return {
    value: { gerilimCokmesi_yuzde: yuzde },
    intermediates: {
      calisma_gorunur_gucu_kVA: sCalisma,
      kalkis_gorunur_gucu_kVA: sKalkis,
      kalkis_jenerator_orani: sKalkis / input.jeneratorGucu_kVA,
      motor_gerilimi_pu: 1 - cokme,
    },
    standardsUsed: [STD],
    verdict: yuzde <= input.izinVerilenCokme_yuzde
      ? { status: "uygun", note: "Kalkış gerilim çökmesi izin verilen sınırın altında." }
      : yuzde <= input.izinVerilenCokme_yuzde * 1.2
        ? { status: "sinirda", note: "Çökme sınıra yakın; yumuşak yolverici/yıldız-üçgen veya daha büyük jeneratör düşünün." }
        : { status: "uygunsuz", note: "Gerilim çökmesi aşırı; motor kalkamayabilir veya kontaktörler bırakabilir." },
  };
}

export const jeneratorMotorKalkisGerilimCokmesi: CalcModule<JeneratorMotorKalkisGerilimCokmesiInput, JeneratorMotorKalkisGerilimCokmesiOutput> = {
  id: "jenerator-motor-kalkis-gerilim-cokmesi",
  title: "Jeneratörle Motor Kalkışında Gerilim Çökmesi",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: jeneratorMotorKalkisGerilimCokmesiInputSchema,
  compute,
};
