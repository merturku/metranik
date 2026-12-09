import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { kanalBoyutlandirmaSmacna } from "../modules/kanal-boyutlandirma-smacna";
import { kanalSurtunmeBasincKaybi } from "../modules/kanal-surtunme-basinc-kaybi";
import { kanalYerelKayipBasinc } from "../modules/kanal-yerel-kayip-basinc";
import { fanGucu } from "../modules/fan-gucu";
import { standartMotorGucuSecimi } from "../modules/standart-motor-gucu-secimi";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;
const ara = (r: R, id: string, k: string): number => r[id]?.intermediates[k] as number;
// Debi m³/h: adım 1'in kesit alanı × hedef hız (Q = A·v)
const debiM3h = (r: R): number => ara(r, "kanal", "kesitAlani_m2") * ara(r, "kanal", "hedefHiz_m_s") * 3600;

// Havalandırma kanalı + fan ön boyutlandırma akışı: kanal çapı → sürtünme kaybı → fiting kaybı → fan gücü → standart motor.
export const kanalFanAkisi: AkisTanim = {
  id: "kanal-fan",
  baslik: "Havalandırma Kanalı ve Fan Motoru",
  aciklama:
    "Hava debisi ve hedef hızdan kanal çapını, sürtünme ve fiting basınç kayıplarını, fan mil gücünü ve standart motor gücünü tek akışta hesaplar. Debi ve kesit adım adım aktarılır. Hesap tek bir kritik hat içindir; filtre/serpantin gibi ekipman kayıpları ayrıca eklenmelidir.",
  adimlar: [
    {
      id: "kanal",
      baslik: "1. Kanal Çapı (Debi ve Hıza Göre)",
      aciklama: "A = Q/v, dairesel eşdeğer çap.",
      modul: kanalBoyutlandirmaSmacna,
      alanlar: [
        { key: "debi", label: "Hava Debisi (m³/s)", type: "number", min: 0.01, step: 0.1, varsayilan: 2 },
        { key: "hiz", label: "Hedef Hız (m/s)", type: "number", min: 1, step: 0.5, varsayilan: 8 },
      ],
      anaDeger: "capD_mm",
      birim: "mm",
      ondalik: 0,
    },
    {
      id: "surtunme",
      baslik: "2. Sürtünme Basınç Kaybı",
      aciklama: "Darcy–Weisbach; hidrolik çap ve hız adım 1'den gelir.",
      modul: kanalSurtunmeBasincKaybi,
      alanlar: [
        { key: "surtunmeKatsayisi_f", label: "Sürtünme Katsayısı f", type: "number", min: 0.005, step: 0.001, varsayilan: 0.02 },
        { key: "kanalUzunlugu_L_m", label: "Kanal Uzunluğu (m)", type: "number", min: 1, step: 5, varsayilan: 40 },
        { key: "havaYogunlugu_rho_kgm3", label: "Hava Yoğunluğu (kg/m³)", type: "number", min: 0.5, step: 0.05, varsayilan: 1.2 },
      ],
      turet: (r) => ({ hidroliCap_Dh_m: val(r, "kanal", "capD_mm") / 1000, hiz_V_ms: ara(r, "kanal", "hedefHiz_m_s") }),
      turetilenBilgi: (r) => [
        { etiket: "Kanal çapı (adım 1)", deger: val(r, "kanal", "capD_mm"), birim: "mm" },
        { etiket: "Hız (adım 1)", deger: ara(r, "kanal", "hedefHiz_m_s"), birim: "m/s" },
      ],
      anaDeger: "basincKaybi_Pa",
      birim: "Pa",
      ondalik: 1,
    },
    {
      id: "yerel",
      baslik: "3. Fiting Yerel Kaybı",
      aciklama: "ΔP = ΣC·ρv²/2; kesit alanı ve debi adım 1'den hesaplanır.",
      modul: kanalYerelKayipBasinc,
      alanlar: [
        { key: "kayipKatsayilariToplami", label: "Yerel Kayıp Katsayıları Toplamı ΣC", type: "number", min: 0, step: 0.1, varsayilan: 2.5 },
        { key: "yogunluk_kgm3", label: "Hava Yoğunluğu (kg/m³)", type: "number", min: 0.5, step: 0.05, varsayilan: 1.2 },
      ],
      turet: (r) => ({ debi_m3h: debiM3h(r), kesitAlani_m2: ara(r, "kanal", "kesitAlani_m2") }),
      turetilenBilgi: (r) => [
        { etiket: "Debi (adım 1)", deger: debiM3h(r), birim: "m³/h" },
        { etiket: "Kesit alanı (adım 1)", deger: ara(r, "kanal", "kesitAlani_m2"), birim: "m²" },
      ],
      anaDeger: "yerelKayip_Pa",
      birim: "Pa",
      ondalik: 1,
    },
    {
      id: "fan",
      baslik: "4. Fan Mil Gücü",
      aciklama: "P = Q·(Δp sürtünme + Δp yerel)/η.",
      modul: fanGucu,
      alanlar: [{ key: "fanVerimi_eta", label: "Fan Toplam Verimi (0–1)", type: "number", min: 0.1, step: 0.01, varsayilan: 0.65 }],
      turet: (r) => ({
        debi_Q_m3h: debiM3h(r),
        basincKaybi_dP_Pa: val(r, "surtunme", "basincKaybi_Pa") + val(r, "yerel", "yerelKayip_Pa"),
      }),
      turetilenBilgi: (r) => [
        { etiket: "Sürtünme kaybı (adım 2)", deger: val(r, "surtunme", "basincKaybi_Pa"), birim: "Pa" },
        { etiket: "Yerel kayıp (adım 3)", deger: val(r, "yerel", "yerelKayip_Pa"), birim: "Pa" },
      ],
      anaDeger: "guc_kW",
      birim: "kW",
      ondalik: 2,
    },
    {
      id: "motor",
      baslik: "5. Standart Motor Gücü",
      aciklama: "IEC 60072-1 serisinden yedek çarpanlı güce eşit veya büyük ilk motor.",
      modul: standartMotorGucuSecimi,
      alanlar: [{ key: "yedekCarpani", label: "Yedek Çarpanı (1–2)", type: "number", min: 1, step: 0.05, varsayilan: 1.15 }],
      turet: (r) => ({ milGucu_kW: val(r, "fan", "guc_kW") }),
      turetilenBilgi: (r) => [{ etiket: "Fan mil gücü (adım 4)", deger: val(r, "fan", "guc_kW"), birim: "kW" }],
      anaDeger: "secilenMotor_kW",
      birim: "kW",
      ondalik: 2,
    },
  ],
};
