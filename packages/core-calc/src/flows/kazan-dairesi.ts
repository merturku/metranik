import type { CalcResult } from "../types";
import type { AkisTanim } from "./akis";
import { isitmaYukuTs825 } from "../modules/isitma-yuku-ts825";
import { kazanKapasitesiSecimi } from "../modules/kazan-kapasitesi-secimi";
import { hidronikSuDebisi } from "../modules/hidronik-su-debisi";
import { boruBasincKaybi } from "../modules/boru-basinc-kaybi";
import { pompaSecimi } from "../modules/pompa-secimi";
import { genlesmeTanki } from "../modules/genlesme-tanki";

type R = Record<string, CalcResult<unknown>>;
const val = (r: R, id: string, k: string): number => (r[id]?.value as Record<string, number>)[k] as number;
const ara = (r: R, id: string, k: string): number => r[id]?.intermediates[k] as number;

// Kazan dairesi ön boyutlandırma akışı: ısı yükü → kazan → su debisi → boru kaybı → pompa; genleşme tankı bağımsız dalı.
export const kazanDairesiAkisi: AkisTanim = {
  id: "kazan-dairesi",
  baslik: "Kazan Dairesi Ön Boyutlandırma",
  aciklama:
    "Bina ısı yükünden başlayıp kazan gücünü, devre su debisini, boru basınç kaybını, pompa basma yüksekliğini ve genleşme tankını tek akışta hesaplar. Her adımın çıktısı bir sonrakine otomatik aktarılır.",
  adimlar: [
    {
      id: "isi-yuku",
      baslik: "1. Bina Isı Yükü",
      aciklama: "TS 825 birim yük yöntemi.",
      modul: isitmaYukuTs825,
      alanlar: [
        { key: "alan", label: "Isıtılan Alan (m²)", type: "number", min: 1, step: 10, varsayilan: 1200 },
        {
          key: "sehir",
          label: "Şehir",
          type: "select",
          options: [
            { value: "istanbul", label: "İstanbul" },
            { value: "izmir", label: "İzmir" },
            { value: "ankara", label: "Ankara" },
            { value: "erzurum", label: "Erzurum" },
          ],
          varsayilan: "istanbul",
        },
        {
          key: "cam",
          label: "Cam Tipi",
          type: "select",
          options: [
            { value: "cift", label: "Çift Cam" },
            { value: "tek", label: "Tek Cam" },
          ],
          varsayilan: "cift",
        },
      ],
      anaDeger: "kW",
      birim: "kW",
      ondalik: 1,
    },
    {
      id: "kazan",
      baslik: "2. Kazan Kapasitesi",
      aciklama: "Boru kaybı, ısınma payı ve sıcak su yükü eklenerek kazan gücü.",
      modul: kazanKapasitesiSecimi,
      alanlar: [
        { key: "boruKaybiYuzde", label: "Boru Kaybı Payı (%)", type: "number", min: 0, step: 1, varsayilan: 10 },
        { key: "isinmaPayiYuzde", label: "Isınma Payı (%)", type: "number", min: 0, step: 1, varsayilan: 15 },
        { key: "sicakSuYuku_kW", label: "Sıcak Su Yükü (kW)", type: "number", min: 0, step: 5, varsayilan: 20 },
        { key: "kazanVerimi", label: "Kazan Verimi (0–1)", type: "number", min: 0.5, step: 0.01, varsayilan: 0.92 },
      ],
      turet: (r) => ({ binaIsiYuku_kW: val(r, "isi-yuku", "kW") }),
      turetilenBilgi: (r) => [{ etiket: "Bina ısı yükü (adım 1)", deger: val(r, "isi-yuku", "kW"), birim: "kW" }],
      anaDeger: "kazanGucu_kW",
      birim: "kW",
      ondalik: 1,
    },
    {
      id: "debi",
      baslik: "3. Devre Su Debisi",
      aciklama: "Yalnız ısıtma devresi (sıcak su yükü hariç) için Q = ṁ·cp·ΔT.",
      modul: hidronikSuDebisi,
      alanlar: [{ key: "deltaT", label: "Gidiş–Dönüş Sıcaklık Farkı ΔT (K)", type: "number", min: 1, step: 1, varsayilan: 20 }],
      turet: (r) => ({ isiYuku: ara(r, "kazan", "payli_isitma_yuku_kW") }),
      turetilenBilgi: (r) => [{ etiket: "Paylı ısıtma yükü (adım 2)", deger: ara(r, "kazan", "payli_isitma_yuku_kW"), birim: "kW" }],
      anaDeger: "debi_m3h",
      birim: "m³/h",
      ondalik: 2,
    },
    {
      id: "boru",
      baslik: "4. Boru Basınç Kaybı (Kritik Devre)",
      aciklama: "Darcy–Weisbach; kritik devrenin eşdeğer uzunluğu ve iç çapı girilir. Hız ara değerlerde görünür.",
      modul: boruBasincKaybi,
      alanlar: [
        { key: "capD", label: "Boru İç Çapı (m)", type: "number", min: 0.01, step: 0.005, varsayilan: 0.05 },
        { key: "uzunluk", label: "Eşdeğer Boru Uzunluğu (m)", type: "number", min: 1, step: 5, varsayilan: 100 },
        { key: "surtunmeKatsayisi", label: "Sürtünme Katsayısı f", type: "number", min: 0.005, step: 0.001, varsayilan: 0.025 },
      ],
      turet: (r) => ({ debi: val(r, "debi", "debi_ls") / 1000 }),
      turetilenBilgi: (r) => [{ etiket: "Devre debisi (adım 3)", deger: val(r, "debi", "debi_m3h"), birim: "m³/h" }],
      anaDeger: "basincKaybi_kPa",
      birim: "kPa",
      ondalik: 2,
    },
    {
      id: "pompa",
      baslik: "5. Pompa Seçim Noktası",
      aciklama: "Debi ve basma yüksekliği; katalogdan bu çalışma noktasını karşılayan pompa seçilir.",
      modul: pompaSecimi,
      alanlar: [],
      turet: (r) => ({ debi_m3h: val(r, "debi", "debi_m3h"), basincKaybi_Pa: ara(r, "boru", "basincKaybi_Pa") }),
      turetilenBilgi: (r) => [
        { etiket: "Debi (adım 3)", deger: val(r, "debi", "debi_m3h"), birim: "m³/h" },
        { etiket: "Boru kaybı (adım 4)", deger: ara(r, "boru", "basincKaybi_Pa"), birim: "Pa" },
      ],
      anaDeger: "basmaYuksekligi_m",
      birim: "mSS",
      ondalik: 2,
    },
    {
      id: "tank",
      baslik: "6. Genleşme Tankı",
      aciklama: "Sistem su hacmi ve işletme basınçlarına göre kapalı genleşme tankı hacmi.",
      modul: genlesmeTanki,
      alanlar: [
        { key: "sistemSuHacmi_L", label: "Sistem Su Hacmi (L)", type: "number", min: 1, step: 50, varsayilan: 1000 },
        { key: "genlesmeOrani", label: "Su Genleşme Oranı", type: "number", min: 0.001, step: 0.005, varsayilan: 0.03 },
        { key: "ilkBasinc_bar", label: "İlk (Ön) Basınç (bar, mutlak)", type: "number", min: 0.1, step: 0.1, varsayilan: 1.5 },
        { key: "sonBasinc_bar", label: "Son Basınç (bar, mutlak)", type: "number", min: 0.1, step: 0.1, varsayilan: 3 },
      ],
      anaDeger: "tankHacmi_L",
      birim: "L",
      ondalik: 0,
    },
  ],
};
