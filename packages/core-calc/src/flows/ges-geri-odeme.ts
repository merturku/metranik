import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { gunesPaneliKapasiteHesabi } from "../modules/gunes-paneli-kapasite-hesabi";
import { gunesPaneliYillikUretim } from "../modules/gunes-paneli-yillik-uretim";
import { gunesPaneliGeriOdemeSuresi } from "../modules/gunes-paneli-geri-odeme-suresi";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;

// Konut GES: tüketimden kurulu güce, yıllık üretime ve geri ödemeye.
export const gesGeriOdemeAkisi: AkisTanim = {
  id: "ges-geri-odeme",
  baslik: "Konut GES: Kapasiteden Geri Ödemeye",
  aciklama:
    "Günlük tüketimden gereken kurulu gücü, o güçle yıllık üretimi ve üretimin birim fiyatla değerinden yatırımın basit geri ödeme süresini hesaplar. Üretimin tamamı tasarruf sayılır (öz tüketim/şebekeye satış ayrımı, panel bozunumu ve fiyat artışı yok); kWp başına maliyet ve tarife kullanıcı girdisidir.",
  adimlar: [
    {
      id: "kapasite",
      baslik: "1. Gereken Kurulu Güç",
      aciklama: "kWp = günlük tüketim / (güneşlenme saati × sistem verimi).",
      modul: gunesPaneliKapasiteHesabi,
      alanlar: [
        { key: "gunlukTuketim_kWh", label: "Günlük Tüketim (kWh)", type: "number", min: 0.1, step: 1, varsayilan: 12 },
        { key: "guneslenmeSaati_h", label: "Eşdeğer Güneşlenme Saati (h/gün)", type: "number", min: 0.5, step: 0.1, varsayilan: 4.5 },
        { key: "sistemVerimi", label: "Sistem Verimi (0–1)", type: "number", min: 0.1, step: 0.01, varsayilan: 0.75 },
      ],
      anaDeger: "gerekliGuc_kWp",
      birim: "kWp",
      ondalik: 2,
    },
    {
      id: "uretim",
      baslik: "2. Yıllık Üretim",
      aciklama: "Üretim = kWp × güneşlenme saati × performans oranı × 365. Kurulu güç ve güneşlenme adım 1'den gelir.",
      modul: gunesPaneliYillikUretim,
      alanlar: [{ key: "performansOrani", label: "Performans Oranı PR (0–1)", type: "number", min: 0.1, step: 0.01, varsayilan: 0.75 }],
      turet: (r, g) => ({
        kuruluGuc_kWp: val(r, "kapasite", "gerekliGuc_kWp"),
        guneslenmeSaati_h: g["kapasite"]!["guneslenmeSaati_h"] as number,
      }),
      turetilenBilgi: (r) => [{ etiket: "Kurulu güç (adım 1)", deger: val(r, "kapasite", "gerekliGuc_kWp"), birim: "kWp" }],
      anaDeger: "yillikUretim_kWh",
      birim: "kWh/yıl",
      ondalik: 0,
    },
    {
      id: "geri-odeme",
      baslik: "3. Basit Geri Ödeme",
      aciklama: "Yatırım = kWp × birim maliyet; yıllık tasarruf = üretim × tarife.",
      modul: gunesPaneliGeriOdemeSuresi,
      alanlar: [
        { key: "birimMaliyet_TLkWp", label: "Kurulu Maliyet (₺/kWp)", type: "number", min: 1, step: 1000, varsayilan: 30000 },
        { key: "tarife_TLkWh", label: "Elektrik Birim Fiyatı (₺/kWh)", type: "number", min: 0.01, step: 0.1, varsayilan: 4 },
      ],
      turet: (r, g) => ({
        yatirimMaliyeti_TL: val(r, "kapasite", "gerekliGuc_kWp") * (g["geri-odeme"]!["birimMaliyet_TLkWp"] as number),
        yillikTasarruf_TL: val(r, "uretim", "yillikUretim_kWh") * (g["geri-odeme"]!["tarife_TLkWh"] as number),
      }),
      turetilenBilgi: (r) => [{ etiket: "Yıllık üretim (adım 2)", deger: val(r, "uretim", "yillikUretim_kWh"), birim: "kWh" }],
      anaDeger: "geriOdemeSuresi_yil",
      birim: "yıl",
      ondalik: 1,
    },
  ],
};
