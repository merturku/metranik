import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { gesDiziPanelSayisi } from "../modules/ges-dizi-panel-sayisi";
import { dcKabloGerilimDusumu } from "../modules/dc-kablo-gerilim-dusumu";
import { pvStringSigortaSecimi } from "../modules/pv-string-sigorta-secimi";
import { gesInvertorGucu } from "../modules/ges-invertor-gucu";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;
const ara = (r: R, id: string, k: string): number => r[id]?.intermediates[k] as number;

// GES dizi tasarımı: dizi panel sayısı → DC kablo → string sigortası → invertör gücü.
export const gesDiziAkisi: AkisTanim = {
  id: "ges-dizi",
  baslik: "GES Dizi Tasarımı: Panel Sayısından İnvertöre",
  aciklama:
    "Panel sıcaklık katsayılarıyla dizideki panel sayısını doğrular, dizi DC kablosunun gerilim düşümünü, string sigortasını ve toplam kurulu güce göre invertör gücünü hesaplar. Panel verileri adım 1'de bir kez girilir ve sonraki adımlara aktarılır.",
  adimlar: [
    {
      id: "dizi",
      baslik: "1. Dizi Panel Sayısı (Voc/MPPT Penceresi)",
      aciklama: "Soğukta Voc ≤ invertör azami DC gerilimi; sıcakta Vmp ≥ MPPT alt sınırı (IEC 62548).",
      modul: gesDiziPanelSayisi,
      alanlar: [
        { key: "panelVoc_V", label: "Panel Voc (V)", type: "number", min: 1, step: 0.5, varsayilan: 49.5 },
        { key: "panelVmp_V", label: "Panel Vmp (V)", type: "number", min: 1, step: 0.5, varsayilan: 41.5 },
        { key: "panelImp_A", label: "Panel Imp (A)", type: "number", min: 0.1, step: 0.1, varsayilan: 13 },
        { key: "panelIsc_A", label: "Panel Isc (A)", type: "number", min: 0.1, step: 0.1, varsayilan: 13.9 },
        { key: "panelGucu_W", label: "Panel Gücü (Wp)", type: "number", min: 10, step: 10, varsayilan: 550 },
        { key: "vocSicaklikKatsayisi_yuzdeK", label: "Voc Sıcaklık Katsayısı (%/K, negatif)", type: "number", step: 0.01, varsayilan: -0.27 },
        { key: "vmpSicaklikKatsayisi_yuzdeK", label: "Vmp Sıcaklık Katsayısı (%/K, negatif)", type: "number", step: 0.01, varsayilan: -0.35 },
        { key: "enDusukHucreSicakligi_C", label: "En Düşük Hücre Sıcaklığı (°C)", type: "number", step: 1, varsayilan: -10 },
        { key: "enYuksekHucreSicakligi_C", label: "En Yüksek Hücre Sıcaklığı (°C)", type: "number", step: 1, varsayilan: 70 },
        { key: "invertorMaksDcGerilimi_V", label: "İnvertör Azami DC Gerilimi (V)", type: "number", min: 1, step: 50, varsayilan: 1000 },
        { key: "mpptMinGerilimi_V", label: "MPPT Alt Gerilim (V)", type: "number", min: 1, step: 10, varsayilan: 200 },
        { key: "mpptMaksGerilimi_V", label: "MPPT Üst Gerilim (V)", type: "number", min: 1, step: 10, varsayilan: 800 },
        { key: "dizidekiPanelSayisi", label: "Dizideki Panel Sayısı (seçilen)", type: "number", min: 1, step: 1, varsayilan: 18 },
      ],
      anaDeger: "maksPanelSayisi",
      birim: "panel (azami)",
      ondalik: 0,
    },
    {
      id: "kablo",
      baslik: "2. Dizi DC Kablo Gerilim Düşümü",
      aciklama: "Sistem gerilimi = dizideki panel sayısı × Vmp (STC); akım = panel Imp.",
      modul: dcKabloGerilimDusumu,
      alanlar: [
        { key: "tekYonUzunluk_m", label: "Tek Yön Kablo Uzunluğu (m)", type: "number", min: 1, step: 5, varsayilan: 40 },
        { key: "kesit_mm2", label: "Kablo Kesiti (mm²)", type: "number", min: 1, step: 0.5, varsayilan: 6 },
        { key: "izinVerilenYuzde", label: "İzin Verilen Düşüm (%)", type: "number", min: 0.1, step: 0.1, varsayilan: 1.5 },
      ],
      turet: (_r, g) => ({
        sistemGerilimi_V: (g["dizi"]!["panelVmp_V"] as number) * (g["dizi"]!["dizidekiPanelSayisi"] as number),
        akim_A: g["dizi"]!["panelImp_A"] as number,
      }),
      anaDeger: "gerilimDusumu_V",
      birim: "V",
      ondalik: 2,
    },
    {
      id: "sigorta",
      baslik: "3. String Sigortası",
      aciklama: "Paralel string sayısına göre ters akım kontrolü ve gPV serisinden sigorta.",
      modul: pvStringSigortaSecimi,
      alanlar: [
        { key: "paralelStringSayisi", label: "Paralel String Sayısı", type: "number", min: 1, step: 1, varsayilan: 3 },
        { key: "modulAzamiSeriSigorta_A", label: "Modül Azami Seri Sigorta (A, üretici)", type: "number", min: 1, step: 1, varsayilan: 25 },
      ],
      turet: (_r, g) => ({ modulIsc_A: g["dizi"]!["panelIsc_A"] as number }),
      anaDeger: "sigortaAnma_A",
      birim: "A",
      ondalik: 0,
    },
    {
      id: "invertor",
      baslik: "4. İnvertör Gücü",
      aciklama: "Kurulu güç = panel/dizi × string sayısı × panel gücü; hedef DC/AC oranına göre ticari basamak.",
      modul: gesInvertorGucu,
      alanlar: [{ key: "hedefDcAcOrani", label: "Hedef DC/AC Oranı (1–1,6)", type: "number", min: 1, step: 0.05, varsayilan: 1.2 }],
      turet: (_r, g) => ({
        dcPanelGucu_kWp:
          ((g["dizi"]!["dizidekiPanelSayisi"] as number) *
            (g["sigorta"]!["paralelStringSayisi"] as number) *
            (g["dizi"]!["panelGucu_W"] as number)) /
          1000,
      }),
      turetilenBilgi: (r) => [
        { etiket: "Dizi gerilim düşümü (adım 2)", deger: ara(r, "kablo", "gerilim_dusumu_yuzde"), birim: "%" },
        { etiket: "Sigorta (adım 3)", deger: val(r, "sigorta", "sigortaAnma_A"), birim: "A" },
      ],
      anaDeger: "invertorGucu_kW",
      birim: "kW",
      ondalik: 1,
    },
  ],
};
