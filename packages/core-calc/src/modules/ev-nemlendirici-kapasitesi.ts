import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Ev nemlendirici: dış havanın hava değişimiyle getirdiği nem ile hedef iç nem arasındaki fark.
// ṁsu = V·n·ρ·(W_hedef − W_dış), W = 0,622·pv/(p − pv), psat Magnus (hPa), p = 1013,25 hPa.
export const evNemlendiriciKapasitesiInputSchema = z.object({
  hacim_m3: z.number().positive(),
  havaDegisim_1h: z.number().nonnegative(),
  icSicaklik_C: z.number().min(-10).max(40),
  hedefRH_pct: z.number().positive().max(100),
  disSicaklik_C: z.number().min(-40).max(45),
  disRH_pct: z.number().min(0).max(100),
});
export type EvNemlendiriciKapasitesiInput = z.infer<typeof evNemlendiriciKapasitesiInputSchema>;
export interface EvNemlendiriciKapasitesiOutput {
  litreGun: number;
}

const STD = "Psikrometri: W = 0,622·pv/(p − pv), Magnus doyma basıncı (ASHRAE Fundamentals Böl. 1 ile uyumlu yaklaşım)";
const P_HPA = 1013.25;
const RHO = 1.2;

const psat = (t: number) => 6.112 * Math.exp((17.62 * t) / (243.12 + t));
const nemOrani = (t: number, rh: number) => {
  const pv = (rh / 100) * psat(t);
  return (0.622 * pv) / (P_HPA - pv);
};

function compute(i: EvNemlendiriciKapasitesiInput): CalcResult<EvNemlendiriciKapasitesiOutput> {
  const wIc = nemOrani(i.icSicaklik_C, i.hedefRH_pct);
  const wDis = nemOrani(i.disSicaklik_C, i.disRH_pct);
  const dW = wIc - wDis;
  const havaKgH = i.hacim_m3 * i.havaDegisim_1h * RHO;
  const kgH = Math.max(0, havaKgH * dW);
  return {
    value: { litreGun: kgH * 24 },
    intermediates: {
      Wic_gkg: wIc * 1000,
      Wdis_gkg: wDis * 1000,
      nemFarki_gkg: dW * 1000,
      suDebisi_kgsaat: kgH,
    },
    standardsUsed: [STD],
    verdict:
      dW > 0
        ? { status: "uygun", note: "Dış hava hedeften kuru: nemlendirme gerekir, kapasite hesaplandı." }
        : { status: "sinirda", note: "Dış hava hedef iç nemden nemli: nemlendirme gerekmez (sonuç 0)." },
  };
}

export const evNemlendiriciKapasitesi: CalcModule<EvNemlendiriciKapasitesiInput, EvNemlendiriciKapasitesiOutput> = {
  id: "ev-nemlendirici-kapasitesi",
  title: "Ev Nemlendirici Kapasitesi",
  discipline: "ev",
  standards: [STD],
  inputSchema: evNemlendiriciKapasitesiInputSchema,
  compute,
};
