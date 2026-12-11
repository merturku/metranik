import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { kondansatorBankasiKademelendirme } from "../modules/kondansator-bankasi-kademelendirme";
import { kompanzasyonRezonansKontrolu } from "../modules/kompanzasyon-rezonans-kontrolu";
import { kondansatorKabloSalterAkimi } from "../modules/kondansator-kablo-salter-akimi";

type R = Record<string, CalcResult<unknown>>;
const ara = (r: R, id: string, k: string): number => r[id]?.intermediates[k] as number;

// Reaktif güç kompanzasyonu: banka gücü ve kademe → rezonans kontrolü → kol akımı.
export const kompanzasyonSistemiAkisi: AkisTanim = {
  id: "kompanzasyon-sistemi",
  baslik: "Reaktif Güç Kompanzasyonu: Banka, Rezonans ve Kol Akımı",
  aciklama:
    "Hedef cosφ için gereken kondansatör gücünü standart kademelere yuvarlar, kurulu güçle şebeke rezonans mertebesini riskli harmonikten uzaklık açısından kontrol eder ve kurulu güce göre kondansatör kolunun tasarım akımını verir. Yalnız tek frekans rezonansı (seri reaktör/harmonik akışı yok) değerlendirilir.",
  adimlar: [
    {
      id: "banka",
      baslik: "1. Banka Gücü ve Kademelendirme",
      aciklama: "Qc = P(tanφ1 − tanφ2); kademe gücü standart seriye yuvarlanır (IEC 60831-1).",
      modul: kondansatorBankasiKademelendirme,
      alanlar: [
        { key: "aktifGuc_kW", label: "Aktif Güç (kW)", type: "number", min: 1, step: 10, varsayilan: 400 },
        { key: "mevcutCosPhi", label: "Mevcut cosφ", type: "number", min: 0.1, step: 0.01, varsayilan: 0.75 },
        { key: "hedefCosPhi", label: "Hedef cosφ", type: "number", min: 0.1, step: 0.01, varsayilan: 0.97 },
        { key: "kademeSayisi", label: "Kademe Sayısı", type: "number", min: 1, step: 1, varsayilan: 12 },
      ],
      anaDeger: "gerekliQc_kvar",
      birim: "kvar",
      ondalik: 1,
    },
    {
      id: "rezonans",
      baslik: "2. Rezonans Kontrolü",
      aciklama: "h = √(Ssc/Qc), kurulu kondansatör gücü adım 1'den; riskli harmonikten göreli uzaklık toleransla karşılaştırılır.",
      modul: kompanzasyonRezonansKontrolu,
      alanlar: [
        { key: "kisaDevreGucu_Ssc_kVA", label: "Bara Kısa Devre Gücü Ssc (kVA)", type: "number", min: 1, step: 1000, varsayilan: 16667 },
        { key: "riskliHarmonikMertebe_h", label: "Riskli Harmonik Mertebesi", type: "number", min: 2, step: 1, varsayilan: 5 },
        { key: "toleransOrani", label: "Güvenli Uzaklık Oranı (0–1)", type: "number", min: 0.01, step: 0.05, varsayilan: 0.15 },
      ],
      turet: (r) => ({ kompanzasyonGucu_Qc_kVAr: ara(r, "banka", "kurulu_guc_kvar") }),
      turetilenBilgi: (r) => [{ etiket: "Kurulu güç (adım 1)", deger: ara(r, "banka", "kurulu_guc_kvar"), birim: "kvar" }],
      anaDeger: "rezonansHarmonikMertebesi_h",
      birim: "mertebe",
      ondalik: 2,
    },
    {
      id: "kol",
      baslik: "3. Kondansatör Kolu Tasarım Akımı",
      aciklama: "In = Q/(√3·U); kablo ve koruma cihazı In × aşırı akım çarpanına göre seçilir.",
      modul: kondansatorKabloSalterAkimi,
      alanlar: [
        { key: "hatGerilimi_V", label: "Hat Gerilimi (V)", type: "number", min: 1, step: 10, varsayilan: 400 },
        { key: "asiriAkimCarpani", label: "Aşırı Akım Çarpanı (1–2)", type: "number", min: 1, step: 0.01, varsayilan: 1.43 },
      ],
      turet: (r) => ({ guc_kvar: ara(r, "banka", "kurulu_guc_kvar") }),
      turetilenBilgi: (r) => [{ etiket: "Kurulu güç (adım 1)", deger: ara(r, "banka", "kurulu_guc_kvar"), birim: "kvar" }],
      anaDeger: "tasarimAkimi_A",
      birim: "A",
      ondalik: 1,
    },
  ],
};
