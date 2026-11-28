import { z } from "zod";
import type { CalcModule, CalcResult } from "../types";

// Basınçlı kum filtresi: A = Q/v_f; filtre başına alan A/n; çap D = √(4A/π).
// Geri yıkama/arıza durumunda bir filtre devre dışıyken kalan filtrelerde hız Q/((n−1)A_f) ≤ v_maks kontrol edilir.
export const basincliKumFiltresiBoyutlandirmaInputSchema = z.object({
  debi_m3_h: z.number().positive(),
  filtreHizi_m_h: z.number().positive(),
  filtreSayisi: z.number().int().min(1).max(20),
  azamiHiz_m_h: z.number().positive(),
});
export type BasincliKumFiltresiBoyutlandirmaInput = z.infer<typeof basincliKumFiltresiBoyutlandirmaInputSchema>;
export interface BasincliKumFiltresiBoyutlandirmaOutput {
  filtreCapi_m: number;
}

const STD = "Su arıtma pratiği: A = Q/v_f (hız sınırı üretici/şartnameden)";

function compute(input: BasincliKumFiltresiBoyutlandirmaInput): CalcResult<BasincliKumFiltresiBoyutlandirmaOutput> {
  const aToplam = input.debi_m3_h / input.filtreHizi_m_h;
  const aTek = aToplam / input.filtreSayisi;
  const d = Math.sqrt((4 * aTek) / Math.PI);
  const n = input.filtreSayisi;
  const hizYedek = n > 1 ? input.debi_m3_h / ((n - 1) * aTek) : input.filtreHizi_m_h;
  const kontrolHiz = hizYedek;
  return {
    value: { filtreCapi_m: d },
    intermediates: {
      toplam_alan_m2: aToplam,
      filtre_basina_alan_m2: aTek,
      bir_filtre_devre_disi_hiz_m_h: hizYedek,
      filtre_basina_debi_m3_h: input.debi_m3_h / n,
    },
    standardsUsed: [STD],
    verdict: kontrolHiz <= input.azamiHiz_m_h
      ? { status: "uygun", note: n > 1 ? "Bir filtre devre dışıyken de hız sınırı aşılmıyor." : "Filtre hızı sınırın altında (yedek filtre yok)." }
      : { status: "uygunsuz", note: "Bir filtre geri yıkamadayken kalan filtrelerde hız sınırı aşılıyor; filtre sayısını/alanı artırın." },
  };
}

export const basincliKumFiltresiBoyutlandirma: CalcModule<BasincliKumFiltresiBoyutlandirmaInput, BasincliKumFiltresiBoyutlandirmaOutput> = {
  id: "basincli-kum-filtresi-boyutlandirma",
  title: "Basınçlı Kum Filtresi Boyutlandırma",
  discipline: "mekanik",
  standards: [STD],
  inputSchema: basincliKumFiltresiBoyutlandirmaInputSchema,
  compute,
};
