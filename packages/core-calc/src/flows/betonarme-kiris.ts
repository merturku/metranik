import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { basitKirisKesitTesirleri } from "../modules/basit-kiris-kesit-tesirleri";
import { kirisEgilmeDonatisiGerekli } from "../modules/kiris-egilme-donatisi-gerekli";
import { kesmeDonatisiMinimumOrani } from "../modules/kesme-donatisi-minimum-orani";
import { kirisSehimKontrolu } from "../modules/kiris-sehim-kontrolu";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;

// Basit mesnetli betonarme kiriş: tesirler → eğilme donatısı → etriye → sehim.
export const betonarmeKirisAkisi: AkisTanim = {
  id: "betonarme-kiris",
  baslik: "Betonarme Kiriş: Tesirlerden Donatıya ve Sehime",
  aciklama:
    "Basit mesnetli kirişin tasarım yüklerinden kesit tesirlerini, tek donatılı kesitte gerekli eğilme donatısını, etriye asgari oranı/azami aralığını ve hizmet yükü altındaki sehmi hesaplar. Ön boyutlandırmadır: sehim brüt kesit atalet momentiyle (çatlamış kesit ve sünme yok), kesme dayanımı kontrolü yapılmaz.",
  adimlar: [
    {
      id: "tesir",
      baslik: "1. Kesit Tesirleri",
      aciklama: "Mmaks = wL²/8 + PL/4, Vmaks = mesnet reaksiyonu (çarpanlı tasarım yükleriyle).",
      modul: basitKirisKesitTesirleri,
      alanlar: [
        { key: "aciklik_m", label: "Açıklık (m)", type: "number", min: 0.5, step: 0.5, varsayilan: 6 },
        { key: "yayiliYuk_kNm", label: "Tasarım Yayılı Yükü (kN/m)", type: "number", min: 0, step: 5, varsayilan: 45 },
        { key: "ortaTekilYuk_kN", label: "Orta Tekil Tasarım Yükü (kN)", type: "number", min: 0, step: 10, varsayilan: 0 },
      ],
      anaDeger: "Mmaks_kNm",
      birim: "kNm",
      ondalik: 1,
    },
    {
      id: "donati",
      baslik: "2. Eğilme Donatısı",
      aciklama: "TS 500 dikdörtgen gerilim bloğu, tek donatılı kesit; ρmin/ρmax kontrolü.",
      modul: kirisEgilmeDonatisiGerekli,
      alanlar: [
        { key: "genislik_b_mm", label: "Kiriş Genişliği b (mm)", type: "number", min: 100, step: 50, varsayilan: 300 },
        { key: "faydaliYukseklik_d_mm", label: "Faydalı Yükseklik d (mm)", type: "number", min: 100, step: 10, varsayilan: 550 },
        { key: "fck_MPa", label: "Beton fck (MPa)", type: "number", min: 10, step: 5, varsayilan: 30 },
        { key: "fyk_MPa", label: "Donatı fyk (MPa)", type: "number", min: 200, step: 20, varsayilan: 420 },
      ],
      turet: (r) => ({ tasarimMomenti_kNm: val(r, "tesir", "Mmaks_kNm") }),
      turetilenBilgi: (r) => [{ etiket: "Tasarım momenti (adım 1)", deger: val(r, "tesir", "Mmaks_kNm"), birim: "kNm" }],
      anaDeger: "gerekliAs_mm2",
      birim: "mm²",
      ondalik: 0,
    },
    {
      id: "etriye",
      baslik: "3. Etriye Asgari Oranı ve Azami Aralık",
      aciklama: "ρw ≥ 0,3 fctd/fywd (TS 500 §8.1.5); b ve fck adım 2'den.",
      modul: kesmeDonatisiMinimumOrani,
      alanlar: [
        { key: "fywk_MPa", label: "Etriye fywk (MPa)", type: "number", min: 200, step: 20, varsayilan: 420 },
        { key: "etriyeCapi_mm", label: "Etriye Çapı (mm)", type: "number", min: 6, step: 2, varsayilan: 8 },
        { key: "kolSayisi", label: "Etriye Kol Sayısı", type: "number", min: 1, step: 1, varsayilan: 2 },
      ],
      turet: (_r, g) => ({
        fck_MPa: g["donati"]!["fck_MPa"] as number,
        b_mm: g["donati"]!["genislik_b_mm"] as number,
      }),
      anaDeger: "roMin",
      birim: "oran",
      ondalik: 5,
    },
    {
      id: "sehim",
      baslik: "4. Sehim Kontrolü (Hizmet Yükü)",
      aciklama: "δ = 5wL⁴/(384EI), I = b·h³/12 brüt kesit; L/250 servis sınırı.",
      modul: kirisSehimKontrolu,
      alanlar: [
        { key: "hizmetYuku_kNm", label: "Hizmet (Çarpansız) Yayılı Yük (kN/m)", type: "number", min: 0.1, step: 1, varsayilan: 31 },
        { key: "toplamYukseklik_h_mm", label: "Kiriş Toplam Yüksekliği h (mm)", type: "number", min: 150, step: 50, varsayilan: 600 },
        { key: "elastisiteModulu_MPa", label: "Beton Elastisite Modülü E (MPa)", type: "number", min: 1000, step: 1000, varsayilan: 32000 },
      ],
      turet: (_r, g) => {
        const b = g["donati"]!["genislik_b_mm"] as number;
        const h = g["sehim"]!["toplamYukseklik_h_mm"] as number;
        return {
          yayiliYuk_w_Nm: (g["sehim"]!["hizmetYuku_kNm"] as number) * 1000,
          aciklik_L_m: g["tesir"]!["aciklik_m"] as number,
          elastisiteModulu_E_Pa: (g["sehim"]!["elastisiteModulu_MPa"] as number) * 1e6,
          ataletMomenti_I_m4: (b * h ** 3) / 12 / 1e12,
        };
      },
      anaDeger: "sehim_mm",
      birim: "mm",
      ondalik: 2,
    },
  ],
};
