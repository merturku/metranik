"use client";

import { evKonutHavalandirmaAshrae622 } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvKonutHavalandirmaAshrae622Page() {
  return (
    <CalcPage
      module={evKonutHavalandirmaAshrae622}
      standardsLabel={"ASHRAE 62.2-2016"}
      description={"Konutun zemin alanı ve yatak odası sayısına göre gereken sürekli havalandırma debisini ve hava değişim sayısını hesaplar."}
      formula={"Qtop = 0,15·A + 3,5·(Nyatak + 1)  [L/s];  Qfan = max(0; Qtop − Qinf)"}
      engineeringNote={"Formül ASHRAE 62.2-2016 sürümündendir; yerel yönetmelik veya güncel sürümle teyit edin. Infiltrasyon kredisi bina sızdırmazlık testine dayanır (Bina Hava Sızdırmazlığı modülü); bilinmiyorsa 0 girin. Mutfak (50 L/s) ve banyo (25 L/s) aralıklı egzoz debileri bilgi amaçlıdır."}
      fields={[
        { key: "zeminAlani_m2", label: "Zemin Alanı (m²)", type: "number", step: 5, min: 1 },
        { key: "yatakOdasiSayisi", label: "Yatak Odası Sayısı", type: "number", step: 1, min: 0 },
        { key: "infiltrasyonKredisi_L_s", label: "Infiltrasyon Kredisi (L/s)", type: "number", step: 1, min: 0 },
        { key: "hacim_m3", label: "Konut Hacmi (m³)", type: "number", step: 10, min: 1 },
      ]}
      defaults={{ zeminAlani_m2: 100, yatakOdasiSayisi: 3, infiltrasyonKredisi_L_s: 0, hacim_m3: 250 }}
      mainUnit={"L/s"}
      mainValueKey={"fanDebisi_L_s"}
      mainDecimals={1}
      intermediateLabels={{
        "toplam_gerekli_L_s": "Toplam gerekli debi (L/s)",
        "fan_debisi_m3_h": "Fan debisi (m³/h)",
        "hava_degisim_sayisi_1_h": "Hava değişim sayısı (1/h)",
        "mutfak_aralikli_egzoz_L_s": "Mutfak aralıklı egzoz (L/s)",
        "banyo_aralikli_egzoz_L_s": "Banyo aralıklı egzoz (L/s)",
      }}
    />
  );
}
