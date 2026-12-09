import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { motorAnmaAkimi } from "../modules/motor-anma-akimi";
import { kabloKesitiIec60364 } from "../modules/kablo-kesiti-iec60364";
import { kabloStandartKesitSecimi } from "../modules/kablo-standart-kesit-secimi";
import { kesiciNominalAkimSecimi } from "../modules/kesici-nominal-akim-secimi";
import { kabloAsiriYukKorumaKontrolu } from "../modules/kablo-asiri-yuk-koruma-kontrolu";
import { motorYolVermeAkimi } from "../modules/motor-yol-verme-akimi";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;

// Motor besleme hattı ön boyutlandırma akışı: anma akımı → gerilim düşümüne göre kesit → standart kesit
// → kesici → kablo/koruma koordinasyonu; yol verme akımı bağımsız dalı. Iz (kablo akım taşıma) tablodan girilir.
export const motorBeslemeAkisi: AkisTanim = {
  id: "motor-besleme",
  baslik: "Motor Besleme Hattı (Kablo + Koruma)",
  aciklama:
    "Motor gücünden anma akımını, gerilim düşümüne göre kablo kesitini, standart kesiti, kesici nominal akımını ve kablo–koruma koordinasyonunu tek akışta kontrol eder. Kablo akım taşıma kapasitesi (Iz) döşeme koşullarına göre tablodan girilir.",
  adimlar: [
    {
      id: "motor",
      baslik: "1. Motor Anma Akımı",
      aciklama: "I = Pmil / (√3·U·η·cosφ).",
      modul: motorAnmaAkimi,
      alanlar: [
        { key: "milGucu_kW", label: "Mil Gücü (kW)", type: "number", min: 0.1, step: 1, varsayilan: 30 },
        { key: "gerilim_V", label: "Hat Gerilimi (V)", type: "number", min: 1, step: 10, varsayilan: 400 },
        { key: "verim_yuzde", label: "Verim (%)", type: "number", min: 1, step: 1, varsayilan: 92 },
        { key: "gucFaktoru_cosfi", label: "Güç Faktörü cosφ", type: "number", min: 0.1, step: 0.01, varsayilan: 0.86 },
      ],
      anaDeger: "anmaAkimi_A",
      birim: "A",
      ondalik: 1,
    },
    {
      id: "kesit",
      baslik: "2. Gerilim Düşümüne Göre Kesit",
      aciklama: "Bakır iletken; ΔU = √3·ρ·L·I / S (üç faz).",
      modul: kabloKesitiIec60364,
      alanlar: [
        { key: "uzunluk_m", label: "Kablo Uzunluğu (m)", type: "number", min: 1, step: 5, varsayilan: 80 },
        { key: "izinliGerilimDusumu_V", label: "İzin Verilen Gerilim Düşümü (V)", type: "number", min: 0.1, step: 1, varsayilan: 8 },
        {
          key: "faz",
          label: "Faz",
          type: "select",
          options: [
            { value: "uc", label: "Üç faz" },
            { value: "tek", label: "Tek faz" },
          ],
          varsayilan: "uc",
        },
      ],
      turet: (r) => ({ akim_A: val(r, "motor", "anmaAkimi_A") }),
      turetilenBilgi: (r) => [{ etiket: "Motor anma akımı (adım 1)", deger: val(r, "motor", "anmaAkimi_A"), birim: "A" }],
      anaDeger: "kesit_mm2",
      birim: "mm²",
      ondalik: 2,
    },
    {
      id: "standart",
      baslik: "3. Standart Kesit",
      aciklama: "IEC 60228 serisinden hesaplanan kesite eşit veya büyük ilk kesit.",
      modul: kabloStandartKesitSecimi,
      alanlar: [],
      turet: (r) => ({ hesaplananKesit_mm2: val(r, "kesit", "kesit_mm2") }),
      turetilenBilgi: (r) => [{ etiket: "Hesaplanan kesit (adım 2)", deger: val(r, "kesit", "kesit_mm2"), birim: "mm²" }],
      anaDeger: "standartKesit_mm2",
      birim: "mm²",
      ondalik: 0,
    },
    {
      id: "kesici",
      baslik: "4. Kesici Nominal Akımı",
      aciklama: "IEC 60898-1 tercihli akımlarından anma akımını karşılayan ilk değer.",
      modul: kesiciNominalAkimSecimi,
      alanlar: [],
      turet: (r) => ({ tasarimAkimi_A: val(r, "motor", "anmaAkimi_A") }),
      turetilenBilgi: (r) => [{ etiket: "Tasarım akımı Ib (adım 1)", deger: val(r, "motor", "anmaAkimi_A"), birim: "A" }],
      anaDeger: "nominalAkim_A",
      birim: "A",
      ondalik: 0,
    },
    {
      id: "koordinasyon",
      baslik: "5. Kablo–Koruma Koordinasyonu",
      aciklama: "Ib ≤ In ≤ Iz ve I2 ≤ 1,45·Iz. Iz, seçilen standart kesit için döşeme yöntemine göre tablodan girilir.",
      modul: kabloAsiriYukKorumaKontrolu,
      alanlar: [
        { key: "kabloAkimTasima_A", label: "Kablo Akım Taşıma Kapasitesi Iz (A, tablodan)", type: "number", min: 1, step: 5, varsayilan: 90 },
        {
          key: "korumaTipi",
          label: "Koruma Tipi",
          type: "select",
          options: [
            { value: "kesici", label: "Kesici" },
            { value: "sigorta", label: "Sigorta (gG)" },
          ],
          varsayilan: "kesici",
        },
      ],
      turet: (r) => ({ tasarimAkimi_A: val(r, "motor", "anmaAkimi_A"), korumaNominalAkimi_A: val(r, "kesici", "nominalAkim_A") }),
      turetilenBilgi: (r) => [
        { etiket: "Tasarım akımı Ib (adım 1)", deger: val(r, "motor", "anmaAkimi_A"), birim: "A" },
        { etiket: "Kesici In (adım 4)", deger: val(r, "kesici", "nominalAkim_A"), birim: "A" },
        { etiket: "Standart kesit (adım 3)", deger: val(r, "standart", "standartKesit_mm2"), birim: "mm²" },
      ],
      anaDeger: "I2_A",
      birim: "A",
      ondalik: 1,
    },
    {
      id: "yolverme",
      baslik: "6. Yol Verme Akımı",
      aciklama: "Doğrudan yol vermede kalkış akımı = anma akımı × başlama oranı (üretici verisi).",
      modul: motorYolVermeAkimi,
      alanlar: [{ key: "baslamaOrani", label: "Başlama Akımı Oranı (Ia/In)", type: "number", min: 1, step: 0.5, varsayilan: 7 }],
      turet: (r) => ({ nominalAkim_A: val(r, "motor", "anmaAkimi_A") }),
      turetilenBilgi: (r) => [{ etiket: "Motor anma akımı (adım 1)", deger: val(r, "motor", "anmaAkimi_A"), birim: "A" }],
      anaDeger: "kalkisAkimi_A",
      birim: "A",
      ondalik: 0,
    },
  ],
};
