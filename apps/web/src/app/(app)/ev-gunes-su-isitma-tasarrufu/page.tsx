"use client";

import { evGunesSuIsitmaTasarrufu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvGunesSuIsitmaTasarrufuPage() {
  return (
    <CalcPage
      module={evGunesSuIsitmaTasarrufu}
      standardsLabel={"Enerji dengesi"}
      description={"Kollektör alanı ve yıllık ışınımdan güneş payını, yedek yakıt tasarrufunu ve geri ödeme süresini hesaplar."}
      formula={"Qsol = A·H·η·(1 − kayıp);  f = min(1; Qsol/Qihtiyaç);  Tasarruf = f·Qihtiyaç/ηyedek"}
      engineeringNote={"Yıllık ışınım eğimli yüzey değeri olmalıdır. Yıllık ortalama verim, ISO 9806 katsayılarıyla çalışma sıcaklığında hesaplanmalıdır (Kollektör Verim Eğrisi modülü). Aylık yük/üretim uyumsuzluğu ve depo kayıpları sistem kaybı oranıyla yaklaşık alınır; gerçek güneş payı bu hesaptan düşük çıkabilir."}
      fields={[
        { key: "kollektorAlani_m2", label: "Kollektör Alanı (m²)", type: "number", step: 0.5, min: 0.1 },
        { key: "yillikIsinim_kWh_m2", label: "Yıllık Işınım (kWh/m²·yıl)", type: "number", step: 50, min: 100 },
        { key: "ortalamaVerim", label: "Yıllık Ortalama Verim", type: "number", step: 0.01, min: 0.1 },
        { key: "sistemKaybi", label: "Sistem Kayıpları (0–1)", type: "number", step: 0.01, min: 0 },
        { key: "yillikSicakSuIhtiyaci_kWh", label: "Yıllık Sıcak Su Isı İhtiyacı (kWh)", type: "number", step: 100, min: 1 },
        { key: "yedekIsiticiVerimi", label: "Yedek Isıtıcı Verimi", type: "number", step: 0.01, min: 0.3 },
        { key: "yakitFiyati_TL_kWh", label: "Yakıt/Elektrik Fiyatı (₺/kWh)", type: "number", step: 0.1, min: 0 },
        { key: "yatirim_TL", label: "Sistem Yatırımı (₺)", type: "number", step: 1000, min: 0 },
      ]}
      defaults={{ kollektorAlani_m2: 4, yillikIsinim_kWh_m2: 1500, ortalamaVerim: 0.45, sistemKaybi: 0.15, yillikSicakSuIhtiyaci_kWh: 3000, yedekIsiticiVerimi: 0.9, yakitFiyati_TL_kWh: 2, yatirim_TL: 20000 }}
      mainUnit={""}
      mainValueKey={"gunesPayi"}
      mainDecimals={2}
      intermediateLabels={{
        "yillik_gunes_enerjisi_kWh": "Yıllık güneş enerjisi (kWh)",
        "karsilanan_isi_kWh": "Karşılanan ısı (kWh)",
        "fazla_uretim_kWh": "Fazla üretim (kWh)",
        "yakit_tasarrufu_kWh": "Yakıt tasarrufu (kWh)",
        "yillik_tasarruf_TL": "Yıllık tasarruf (₺)",
        "geri_odeme_yil": "Geri ödeme (yıl)",
      }}
    />
  );
}
