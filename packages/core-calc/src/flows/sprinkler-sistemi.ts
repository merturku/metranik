import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { yanginSuyuDeposuHacmi } from "../modules/yangin-suyu-deposu-hacmi";
import { hazenWilliamsSurtunmeKaybi } from "../modules/hazen-williams-surtunme-kaybi";
import { sprinklerKaynakBasinciGereksinimi } from "../modules/sprinkler-kaynak-basinci-gereksinimi";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;
const ara = (r: R, id: string, k: string): number => r[id]?.intermediates[k] as number;

// Sprinkler sistemi: tasarım debisi ve depo → besleme hattı kaybı → kaynak basıncı kontrolü.
export const sprinklerSistemiAkisi: AkisTanim = {
  id: "sprinkler-sistemi",
  baslik: "Sprinkler Sistemi: Debi, Depo ve Kaynak Basıncı",
  aciklama:
    "Yoğunluk/alan yöntemiyle tasarım debisini ve yangın suyu deposunu, bu debiyle besleme hattının Hazen-Williams sürtünme kaybını ve en uygunsuz sprinklerin gerektirdiği kaynak basıncını hesaplar. Tehlike sınıfı yoğunluk/alan değerleri standarttan kullanıcı girdisidir; tek besleme hattı (tüm debi tek boruda) varsayılır.",
  adimlar: [
    {
      id: "debi",
      baslik: "1. Tasarım Debisi ve Su Deposu",
      aciklama: "n = ⌈A/As⌉, q = max(D·As; K√Pmin), V = (n·q + hortum)·t (TS EN 12845 / NFPA 13).",
      modul: yanginSuyuDeposuHacmi,
      alanlar: [
        { key: "tasarimYogunlugu_mm_dk", label: "Tasarım Yoğunluğu (mm/dk)", type: "number", min: 0.1, step: 0.1, varsayilan: 6.1 },
        { key: "tasarimAlani_m2", label: "Tasarım Alanı (m²)", type: "number", min: 1, step: 5, varsayilan: 139 },
        { key: "sprinklerKorumaAlani_m2", label: "Sprinkler Başına Koruma Alanı (m²)", type: "number", min: 1, step: 1, varsayilan: 12 },
        { key: "kFaktoru_Ldk_bar05", label: "K Faktörü (L/dk/bar^0,5)", type: "number", min: 1, step: 1, varsayilan: 80 },
        { key: "asgariSprinklerBasinci_bar", label: "Asgari Sprinkler Basıncı (bar)", type: "number", min: 0.1, step: 0.1, varsayilan: 0.5 },
        { key: "hortumDebisi_Ldk", label: "Hortum Debisi (L/dk)", type: "number", min: 0, step: 50, varsayilan: 950 },
        { key: "calismaSuresi_dk", label: "Çalışma Süresi (dk)", type: "number", min: 1, step: 5, varsayilan: 60 },
      ],
      anaDeger: "depoHacmi_m3",
      birim: "m³",
      ondalik: 1,
    },
    {
      id: "hat",
      baslik: "2. Besleme Hattı Sürtünme Kaybı",
      aciklama: "Hazen-Williams (NFPA 13 SI): debi adım 1'in toplam debisidir.",
      modul: hazenWilliamsSurtunmeKaybi,
      alanlar: [
        { key: "boruIcCapi_mm", label: "Boru İç Çapı (mm)", type: "number", min: 10, step: 5, varsayilan: 150 },
        { key: "puruzlulukKatsayisi_C", label: "Pürüzlülük Katsayısı C", type: "number", min: 60, step: 5, varsayilan: 120 },
        { key: "esdegerBoruBoyu_m", label: "Eşdeğer Boru Boyu (m, fitingler dahil)", type: "number", min: 1, step: 10, varsayilan: 100 },
      ],
      turet: (r) => ({ debi_Lmin: ara(r, "debi", "toplam_debi_Ldk") }),
      turetilenBilgi: (r) => [{ etiket: "Toplam debi (adım 1)", deger: ara(r, "debi", "toplam_debi_Ldk"), birim: "L/dk" }],
      anaDeger: "toplamSurtunmeKaybi_bar",
      birim: "bar",
      ondalik: 3,
    },
    {
      id: "kaynak",
      baslik: "3. Kaynak Basıncı Kontrolü",
      aciklama: "Gerekli = sprinkler basıncı + sürtünme + statik + alarm vanası + emniyet; mevcut basınçla karşılaştırılır.",
      modul: sprinklerKaynakBasinciGereksinimi,
      alanlar: [
        { key: "yukseklik_m", label: "Kaynak–En Yüksek Sprinkler Kotu Farkı (m)", type: "number", step: 1, varsayilan: 12 },
        { key: "alarmVanaKaybi_bar", label: "Alarm Vanası Kaybı (bar)", type: "number", min: 0, step: 0.05, varsayilan: 0.2 },
        { key: "emniyetPayi_bar", label: "Emniyet Payı (bar)", type: "number", min: 0, step: 0.1, varsayilan: 0.5 },
        { key: "mevcutBasinc_bar", label: "Mevcut Kaynak Basıncı (bar)", type: "number", min: 0, step: 0.5, varsayilan: 8 },
      ],
      turet: (r) => ({
        baslikBasinci_bar: ara(r, "debi", "sprinkler_basinci_bar"),
        surtunmeKaybi_bar: val(r, "hat", "toplamSurtunmeKaybi_bar"),
      }),
      turetilenBilgi: (r) => [
        { etiket: "Sprinkler basıncı (adım 1)", deger: ara(r, "debi", "sprinkler_basinci_bar"), birim: "bar" },
        { etiket: "Sürtünme kaybı (adım 2)", deger: val(r, "hat", "toplamSurtunmeKaybi_bar"), birim: "bar" },
      ],
      anaDeger: "gerekliBasinc_bar",
      birim: "bar",
      ondalik: 2,
    },
  ],
};
