import type { CalcResult } from "../types";
import type { AkisTanim, AkisAlan } from "./akis";
import { duvarUDegeriHesabi } from "../modules/duvar-u-degeri-hesabi";
import { isitmaDereceGunYillikEnerji } from "../modules/isitma-derece-gun-yillik-enerji";
import { isiYalitimiGeriOdemeSuresi } from "../modules/isi-yalitimi-geri-odeme-suresi";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;
const ara = (r: R, id: string, k: string): number => r[id]?.intermediates[k] as number;

const yuzey = (): AkisAlan[] => [
  { key: "icYuzeyDirenci_Rsi_m2KW", label: "İç Yüzey Direnci Rsi (m²K/W)", type: "number", min: 0.01, step: 0.01, varsayilan: 0.13 },
  { key: "disYuzeyDirenci_Rse_m2KW", label: "Dış Yüzey Direnci Rse (m²K/W)", type: "number", min: 0.01, step: 0.01, varsayilan: 0.04 },
];

// Dış cephe yalıtımı (mantolama) ısı kaybı ve geri ödeme akışı.
export const yalitimGeriOdemeAkisi: AkisTanim = {
  id: "yalitim-geri-odeme",
  baslik: "Mantolama: Isı Kaybı Azalması ve Geri Ödeme",
  aciklama:
    "Mevcut ve yalıtımlı dış duvarın U değerini, her ikisi için derece-gün yöntemiyle yıllık ısıtma enerjisini ve yalıtım yatırımının basit geri ödeme süresini hesaplar. Yalnız bu duvar yüzeyindeki fark hesaplanır; havalandırma kaybı iki durumda da aynı alınır.",
  adimlar: [
    {
      id: "u-once",
      baslik: "1. Mevcut Duvar U Değeri",
      aciklama: "Katman dirençleri toplamı; U = 1/(Rsi + Σd/λ + Rse).",
      modul: duvarUDegeriHesabi,
      alanlar: [
        { key: "alan_m2", label: "Dış Duvar Alanı (m²)", type: "number", min: 1, step: 10, varsayilan: 300 },
        ...yuzey(),
        { key: "katman1Kalinligi_d1_m", label: "Katman 1 Kalınlık: Tuğla/Beton (m)", type: "number", min: 0.01, step: 0.01, varsayilan: 0.19 },
        { key: "katman1Iletkenlik_k1_WmK", label: "Katman 1 İletkenlik λ (W/mK)", type: "number", min: 0.01, step: 0.05, varsayilan: 0.5 },
        { key: "katman2Kalinligi_d2_m", label: "Katman 2 Kalınlık: Sıva (m)", type: "number", min: 0.005, step: 0.005, varsayilan: 0.03 },
        { key: "katman2Iletkenlik_k2_WmK", label: "Katman 2 İletkenlik λ (W/mK)", type: "number", min: 0.01, step: 0.05, varsayilan: 0.87 },
      ],
      anaDeger: "isiGecirmeKatsayisi_U_Wm2K",
      birim: "W/m²K",
      ondalik: 3,
    },
    {
      id: "u-sonra",
      baslik: "2. Yalıtımlı Duvar U Değeri",
      aciklama: "Mevcut duvar (katman 1) + yalıtım (katman 2). Yüzey dirençleri adım 1 ile aynıdır.",
      modul: duvarUDegeriHesabi,
      alanlar: [
        { key: "katman2Kalinligi_d2_m", label: "Yalıtım Kalınlığı (m)", type: "number", min: 0.005, step: 0.01, varsayilan: 0.05 },
        { key: "katman2Iletkenlik_k2_WmK", label: "Yalıtım İletkenliği λ (W/mK)", type: "number", min: 0.02, step: 0.005, varsayilan: 0.035 },
      ],
      turet: (_r, g) => ({
        icYuzeyDirenci_Rsi_m2KW: g["u-once"]!["icYuzeyDirenci_Rsi_m2KW"] as number,
        disYuzeyDirenci_Rse_m2KW: g["u-once"]!["disYuzeyDirenci_Rse_m2KW"] as number,
        katman1Kalinligi_d1_m: g["u-once"]!["katman1Kalinligi_d1_m"] as number,
        katman1Iletkenlik_k1_WmK: g["u-once"]!["katman1Iletkenlik_k1_WmK"] as number,
      }),
      turetilenBilgi: (r) => [{ etiket: "Mevcut U (adım 1)", deger: val(r, "u-once", "isiGecirmeKatsayisi_U_Wm2K"), birim: "W/m²K" }],
      anaDeger: "isiGecirmeKatsayisi_U_Wm2K",
      birim: "W/m²K",
      ondalik: 3,
    },
    {
      id: "enerji-once",
      baslik: "3. Yıllık Isıtma Enerjisi: Mevcut",
      aciklama: "UA = U·A; derece-gün yöntemiyle yıllık ihtiyaç ve yakıt girişi.",
      modul: isitmaDereceGunYillikEnerji,
      alanlar: [
        { key: "hacim_m3", label: "Bina Hacmi (m³)", type: "number", min: 1, step: 100, varsayilan: 2500 },
        { key: "havaDegisimi_1h", label: "Hava Değişimi (1/h)", type: "number", min: 0, step: 0.1, varsayilan: 0.6 },
        { key: "dereceGun_Kgun", label: "Derece-Gün (K·gün)", type: "number", min: 1, step: 100, varsayilan: 2400 },
        { key: "sistemVerimi", label: "Sistem Verimi (0–1)", type: "number", min: 0.1, step: 0.01, varsayilan: 0.85 },
      ],
      turet: (r, g) => ({
        ua_WK: val(r, "u-once", "isiGecirmeKatsayisi_U_Wm2K") * (g["u-once"]!["alan_m2"] as number),
      }),
      turetilenBilgi: (r) => [{ etiket: "Mevcut U (adım 1)", deger: val(r, "u-once", "isiGecirmeKatsayisi_U_Wm2K"), birim: "W/m²K" }],
      anaDeger: "yillikIhtiyac_kWh",
      birim: "kWh",
      ondalik: 0,
    },
    {
      id: "enerji-sonra",
      baslik: "4. Yıllık Isıtma Enerjisi: Yalıtımlı",
      aciklama: "Aynı bina, hava değişimi, derece-gün ve verim; yalnız duvar UA'sı yeni U ile değişir.",
      modul: isitmaDereceGunYillikEnerji,
      alanlar: [],
      turet: (r, g) => ({
        ua_WK: val(r, "u-sonra", "isiGecirmeKatsayisi_U_Wm2K") * (g["u-once"]!["alan_m2"] as number),
        hacim_m3: g["enerji-once"]!["hacim_m3"] as number,
        havaDegisimi_1h: g["enerji-once"]!["havaDegisimi_1h"] as number,
        dereceGun_Kgun: g["enerji-once"]!["dereceGun_Kgun"] as number,
        sistemVerimi: g["enerji-once"]!["sistemVerimi"] as number,
      }),
      turetilenBilgi: (r) => [{ etiket: "Yalıtımlı U (adım 2)", deger: val(r, "u-sonra", "isiGecirmeKatsayisi_U_Wm2K"), birim: "W/m²K" }],
      anaDeger: "yillikIhtiyac_kWh",
      birim: "kWh",
      ondalik: 0,
    },
    {
      id: "geri-odeme",
      baslik: "5. Basit Geri Ödeme Süresi",
      aciklama: "Yıllık yakıt girişi farkı × yakıt fiyatı ile yatırım karşılaştırılır; enflasyon/iskonto yok.",
      modul: isiYalitimiGeriOdemeSuresi,
      alanlar: [
        { key: "yatirimTutari_TL", label: "Yalıtım Yatırımı (₺)", type: "number", min: 1, step: 1000, varsayilan: 150000 },
        { key: "yakitFiyati_TL_kWh", label: "Yakıt Fiyatı (₺/kWh)", type: "number", min: 0.01, step: 0.1, varsayilan: 2 },
      ],
      turet: (r) => ({ yillikIsiKaybiAzalmasi_kWh: ara(r, "enerji-once", "yakit_girisi_kWh") - ara(r, "enerji-sonra", "yakit_girisi_kWh") }),
      turetilenBilgi: (r) => [
        { etiket: "Yıllık yakıt azalması (adım 3−4)", deger: ara(r, "enerji-once", "yakit_girisi_kWh") - ara(r, "enerji-sonra", "yakit_girisi_kWh"), birim: "kWh" },
      ],
      anaDeger: "geriOdemeSuresi_yil",
      birim: "yıl",
      ondalik: 1,
    },
  ],
};
