import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Motor termik aşırı yük rölesi ayarı: In = P/(√3·U·η·cosφ); doğrudan yolverme Ir = k·In,
// yıldız-üçgende röle sargı (faz) akımına ayarlanır: Ir = k·In/√3. Röle ayar aralığıyla kontrol edilir.
export const motorTermikRoleAyariInputSchema = z
  .object({
    motorGucu_kW: z.number().positive(),
    hatGerilimi_V: z.number().positive(),
    verim: z.number().gt(0).max(1),
    cosPhi: z.number().gt(0).max(1),
    yolVerme: z.enum(["dogrudan", "yildiz-ucgen"]),
    ayarKatsayisi: z.number().min(0.8).max(1.25),
    roleMin_A: z.number().positive(),
    roleMax_A: z.number().positive(),
  })
  .refine((v) => v.roleMax_A > v.roleMin_A, { message: "Röle üst sınırı alt sınırdan büyük olmalı" });
export type MotorTermikRoleAyariInput = z.infer<typeof motorTermikRoleAyariInputSchema>;
export interface MotorTermikRoleAyariOutput {
  ayarAkimi_A: number;
}

const STD = "IEC 60947-4-1 (termik aşırı yük röleleri); ayar motor etiket akımına göre (üretici kataloğundan teyit edin)";

function compute(input: MotorTermikRoleAyariInput): CalcResult<MotorTermikRoleAyariOutput> {
  const In = (input.motorGucu_kW * 1000) / (Math.sqrt(3) * input.hatGerilimi_V * input.verim * input.cosPhi);
  const bolen = input.yolVerme === "yildiz-ucgen" ? Math.sqrt(3) : 1;
  const Ir = (input.ayarKatsayisi * In) / bolen;
  const aralik = input.roleMax_A - input.roleMin_A;
  const icinde = Ir >= input.roleMin_A - 1e-9 && Ir <= input.roleMax_A + 1e-9;
  const kenar = Ir < input.roleMin_A + 0.1 * aralik || Ir > input.roleMax_A - 0.1 * aralik;
  return {
    value: { ayarAkimi_A: Ir },
    intermediates: {
      motor_anma_akimi_A: In,
      bolen: bolen,
      role_araligi_A: `${input.roleMin_A}–${input.roleMax_A}`,
    },
    standardsUsed: [STD],
    verdict: !icinde
      ? { status: "uygunsuz", note: "Hesaplanan ayar akımı röle ayar aralığının dışında; farklı aralıklı röle seçin." }
      : kenar
        ? { status: "sinirda", note: "Ayar akımı aralığın uç %10'unda; daha uygun aralıklı röle tercih edilir." }
        : { status: "uygun", note: "Ayar akımı röle aralığının orta bölgesinde." },
  };
}

export const motorTermikRoleAyari: CalcModule<MotorTermikRoleAyariInput, MotorTermikRoleAyariOutput> = {
  id: "motor-termik-role-ayari",
  title: "Motor Termik Röle Ayar Akımı",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: motorTermikRoleAyariInputSchema,
  compute,
};
