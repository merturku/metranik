import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Kısa devrede bara mesnet aralığı (IEC 60865-1 basitleştirilmiş statik yaklaşım): üç faz düzlemsel dizilimde orta faz
// çizgisel kuvvet f' = 0,75·(μ0/2π)·ip²/a (μ0/2π = 2·10⁻⁷). Eğilme gerilmesi σ = k_m·f'·L²/W; izin σ = q·Rp0,2.
// Azami aralık L = √(k·W·σizin/f'), k = 8 (basit mesnetli) veya 12 (sürekli/ankastre). Dinamik rezonans etkisi (Vσ) dahil değildir.
export const baraMesnetAraligiKisaDevreInputSchema = z.object({
  darbeAkimi_kA: z.number().positive(),
  fazMerkezAraligi_m: z.number().positive(),
  mukavemetMomenti_cm3: z.number().positive(),
  akmaDayanimi_MPa: z.number().positive(),
  plastikKatsayi_q: z.number().min(1).max(1.5),
  mesnetTipi: z.enum(["basit", "surekli"]),
  mevcutAralik_m: z.number().positive(),
});
export type BaraMesnetAraligiKisaDevreInput = z.infer<typeof baraMesnetAraligiKisaDevreInputSchema>;
export interface BaraMesnetAraligiKisaDevreOutput {
  azamiAralik_m: number;
}

const STD = "IEC 60865-1 (kısa devre akımlarının etkileri — basitleştirilmiş statik yaklaşım; dinamik büyütme dahil değil)";
const MU0_2PI = 2e-7;

function compute(i: BaraMesnetAraligiKisaDevreInput): CalcResult<BaraMesnetAraligiKisaDevreOutput> {
  const ip = i.darbeAkimi_kA * 1000;
  const f = 0.75 * MU0_2PI * ip * ip / i.fazMerkezAraligi_m; // N/m
  const k = i.mesnetTipi === "basit" ? 8 : 12;
  const W = i.mukavemetMomenti_cm3 * 1e3; // mm³
  const sigIzin = i.plastikKatsayi_q * i.akmaDayanimi_MPa;
  const lMaks = Math.sqrt((k * W * sigIzin) / 1000 / f); // W·σ N·mm → N·m
  const sigMevcut = (f * i.mevcutAralik_m ** 2 * 1000) / (k * W);
  const oran = i.mevcutAralik_m / lMaks;
  return {
    value: { azamiAralik_m: lMaks },
    intermediates: { cizgiselKuvvet_Nm: f, mevcutGerilme_MPa: sigMevcut, izinGerilme_MPa: sigIzin, aralikOrani: oran },
    standardsUsed: [STD],
    verdict:
      oran <= 0.9
        ? { status: "uygun", note: "Mevcut mesnet aralığı kısa devre eğilme gerilmesi için yeterli." }
        : oran <= 1
          ? { status: "sinirda", note: "Aralık azami değere çok yakın; mesnet sıklaştırmayı düşünün." }
          : { status: "uygunsuz", note: "Mesnet aralığı fazla; aralığı küçültün veya kesiti büyütün." },
  };
}

export const baraMesnetAraligiKisaDevre: CalcModule<BaraMesnetAraligiKisaDevreInput, BaraMesnetAraligiKisaDevreOutput> = {
  id: "bara-mesnet-araligi-kisa-devre",
  title: "Bara Mesnet Aralığı (Kısa Devre Dayanımı)",
  discipline: "elektrik",
  standards: [STD],
  inputSchema: baraMesnetAraligiKisaDevreInputSchema,
  compute,
};
