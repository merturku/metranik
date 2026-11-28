"use client";

import { evIsiPompaliSuIsiticiTasarrufu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvIsiPompaliSuIsiticiTasarrufuPage() {
  return (
    <CalcPage
      module={evIsiPompaliSuIsiticiTasarrufu}
      standardsLabel={"Enerji dengesi (standart yok)"}
      description={"Günlük sıcak su ihtiyacı için elektrikli boyler ile ısı pompalı su ısıtıcının yıllık elektrik tüketimini, tasarrufu ve geri ödeme süresini karşılaştırır."}
      formula={"E = V·cp·ΔT/3600;  Eboyler = E/η;  Eısı pompası = E/SCOP;  Tasarruf = Eboyler − Eısı pompası"}
      engineeringNote={"Su yoğunluğu 1 kg/L, cp = 4,186 kJ/kgK alınır; depo bekleme kayıpları ve mevsimsel şebeke suyu sıcaklığı değişimi dahil değildir. SCOP üretici verisi veya EN 16147 test raporundan alınmalıdır. Elektrik fiyatı ve ek yatırım kullanıcı girdisidir."}
      fields={[
        { key: "gunlukSuKullanimi_L", label: "Günlük Sıcak Su (L)", type: "number", step: 10, min: 1 },
        { key: "sebekeSuSicakligi_C", label: "Şebeke Suyu Sıcaklığı (°C)", type: "number", step: 1 },
        { key: "hedefSicaklik_C", label: "Depo Sıcaklığı (°C)", type: "number", step: 1 },
        { key: "rezistansVerimi", label: "Elektrikli Boyler Verimi", type: "number", step: 0.01, min: 0.5 },
        { key: "isiPompasiSCOP", label: "Isı Pompası SCOP", type: "number", step: 0.1, min: 1 },
        { key: "elektrikFiyati_TL_kWh", label: "Elektrik Fiyatı (₺/kWh)", type: "number", step: 0.1, min: 0 },
        { key: "ekYatirim_TL", label: "Isı Pompası Ek Yatırımı (₺)", type: "number", step: 1000, min: 0 },
      ]}
      defaults={{ gunlukSuKullanimi_L: 150, sebekeSuSicakligi_C: 10, hedefSicaklik_C: 55, rezistansVerimi: 0.95, isiPompasiSCOP: 3, elektrikFiyati_TL_kWh: 3, ekYatirim_TL: 20000 }}
      mainUnit={"kWh/yıl"}
      mainValueKey={"yillikTasarruf_kWh"}
      mainDecimals={0}
      intermediateLabels={{
        yillik_faydali_isi_kWh: "Yıllık faydalı ısı (kWh)",
        rezistans_tuketimi_kWh: "Elektrikli boyler tüketimi (kWh)",
        isi_pompasi_tuketimi_kWh: "Isı pompası tüketimi (kWh)",
        yillik_tasarruf_TL: "Yıllık tasarruf (₺)",
        tasarruf_orani: "Tasarruf oranı",
        geri_odeme_yil: "Geri ödeme (yıl)",
      }}
    />
  );
}
