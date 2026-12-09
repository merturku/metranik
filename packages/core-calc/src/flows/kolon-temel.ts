import type { CalcResult } from "../types";
import type { AkisTanim, AkisAlan } from "./akis";
import { dosemeOluYukuKatmanlar } from "../modules/doseme-olu-yuku-katmanlar";
import { kolonYukToplama } from "../modules/kolon-yuk-toplama";
import { kolonOnBoyutlandirma } from "../modules/kolon-on-boyutlandirma";
import { temelEksantrikYukKontrolu } from "../modules/temel-eksantrik-yuk-kontrolu";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;
const ara = (r: R, id: string, k: string): number => r[id]?.intermediates[k] as number;

const katman = (n: number, mm: number, g: number): AkisAlan[] => [
  { key: `katman${n}_mm`, label: `Katman ${n} Kalınlığı (mm)`, type: "number", min: 0, step: 5, varsayilan: mm },
  { key: `katman${n}_gamma`, label: `Katman ${n} Birim Ağırlık (kN/m³)`, type: "number", min: 0, step: 1, varsayilan: g },
];

// Kolon–temel ön boyutlandırma akışı: döşeme yükü → kolon eksenel yükü → kolon kesiti → temel taban gerilmesi.
export const kolonTemelAkisi: AkisTanim = {
  id: "kolon-temel",
  baslik: "Döşeme Yükünden Kolon ve Temele",
  aciklama:
    "Döşeme katman yüklerinden başlayıp kolon eksenel yükünü, kolon ön kesitini ve tekil temelin taban gerilmesi kontrolünü tek akışta yapar. Yükler çarpanlı (TS 500: 1,4G + 1,6Q) düzeydedir; temel kontrolünde izin verilen gerilme de buna uygun bir limit değer olarak girilmelidir, nihai zemin kontrolü hizmet yüküyle ayrıca yapılmalıdır.",
  adimlar: [
    {
      id: "doseme",
      baslik: "1. Döşeme Ölü + Hareketli Yük",
      aciklama: "Katman kalınlığı × birim ağırlık toplamı; TS 500 tasarım yükü ara değerlerde.",
      modul: dosemeOluYukuKatmanlar,
      alanlar: [
        ...katman(1, 50, 22),
        ...katman(2, 20, 27),
        ...katman(3, 150, 25),
        ...katman(4, 15, 20),
        { key: "hareketliYuk_kNm2", label: "Hareketli Yük (kN/m²)", type: "number", min: 0, step: 0.5, varsayilan: 2 },
      ],
      anaDeger: "oluYuk_kNm2",
      birim: "kN/m²",
      ondalik: 2,
    },
    {
      id: "kolon-yuk",
      baslik: "2. Kolon Eksenel Yükü",
      aciklama: "Etki alanı yöntemi: kat sayısı × alan × tasarım yükü + çatı + öz ağırlık.",
      modul: kolonYukToplama,
      alanlar: [
        { key: "katSayisi", label: "Kat Sayısı", type: "number", min: 1, step: 1, varsayilan: 5 },
        { key: "etkiAlani_m2", label: "Kolon Etki Alanı (m²)", type: "number", min: 1, step: 1, varsayilan: 25 },
        { key: "catiTasarimYuku_kNm2", label: "Çatı Tasarım Yükü (kN/m²)", type: "number", min: 0, step: 1, varsayilan: 8 },
        { key: "kolonOzAgirligi_kN", label: "Kolon Öz Ağırlığı (kN)", type: "number", min: 0, step: 10, varsayilan: 60 },
      ],
      turet: (r) => ({ katTasarimYuku_kNm2: ara(r, "doseme", "tasarim_yuku_TS500_kNm2") }),
      turetilenBilgi: (r) => [{ etiket: "Döşeme tasarım yükü (adım 1)", deger: ara(r, "doseme", "tasarim_yuku_TS500_kNm2"), birim: "kN/m²" }],
      anaDeger: "eksenelYuk_kN",
      birim: "kN",
      ondalik: 0,
    },
    {
      id: "kolon",
      baslik: "3. Kolon Ön Kesiti",
      aciklama: "N / (0,4·fck) kaba kesit; nihai boyut deprem ve narinlik kontrolleriyle belirlenir.",
      modul: kolonOnBoyutlandirma,
      alanlar: [{ key: "betonKarakteristikDayanim_fck_MPa", label: "Beton fck (MPa)", type: "number", min: 10, step: 5, varsayilan: 25 }],
      turet: (r) => ({ eksenelYuk_N_kN: val(r, "kolon-yuk", "eksenelYuk_kN") }),
      turetilenBilgi: (r) => [{ etiket: "Kolon eksenel yükü (adım 2)", deger: val(r, "kolon-yuk", "eksenelYuk_kN"), birim: "kN" }],
      anaDeger: "gerekliKesitAlani_cm2",
      birim: "cm²",
      ondalik: 0,
    },
    {
      id: "temel",
      baslik: "4. Tekil Temel Taban Gerilmesi",
      aciklama: "q = N/A ± M/W; dışmerkezlik çekirdek sınırı L/6 içinde olmalı.",
      modul: temelEksantrikYukKontrolu,
      alanlar: [
        { key: "moment_M_kNm", label: "Kolon Tabanı Momenti M (kNm)", type: "number", min: 0, step: 10, varsayilan: 80 },
        { key: "temelUzunlugu_L_m", label: "Temel Uzunluğu L (m)", type: "number", min: 0.5, step: 0.1, varsayilan: 3 },
        { key: "temelGenisligi_B_m", label: "Temel Genişliği B (m)", type: "number", min: 0.5, step: 0.1, varsayilan: 3 },
        { key: "izinVerilenTasimaGucu_qadm_kPa", label: "İzin Verilen Gerilme (kPa, limit düzeyi)", type: "number", min: 10, step: 10, varsayilan: 250 },
      ],
      turet: (r) => ({ eksenelYuk_N_kN: val(r, "kolon-yuk", "eksenelYuk_kN") }),
      turetilenBilgi: (r) => [{ etiket: "Kolon eksenel yükü (adım 2)", deger: val(r, "kolon-yuk", "eksenelYuk_kN"), birim: "kN" }],
      anaDeger: "maksimumGerilme_qmax_kPa",
      birim: "kPa",
      ondalik: 0,
    },
  ],
};
