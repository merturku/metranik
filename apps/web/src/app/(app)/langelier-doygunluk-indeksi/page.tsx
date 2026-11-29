"use client";

import { langelierDoygunlukIndeksi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function LangelierDoygunlukIndeksiPage() {
  return (
    <CalcPage
      module={langelierDoygunlukIndeksi}
      standardsLabel={"Langelier / APHA 2330"}
      description={"Suyun pH, TDS, sıcaklık, kalsiyum sertliği ve alkalinitesinden kireç çökeltme veya korozif eğilimini hesaplar."}
      formula={"LSI = pH − pHs;  pHs = (9,3 + A + B) − (C + D)"}
      engineeringNote={"Yaklaşık (Carrier/APHA) formüldür; kalsiyum sertliği ve alkalinite mg/L CaCO3 cinsindendir. Kapalı devre ısıtma/soğutma suyu ve kazan suyu için kimyasal şartlandırma uzman görüşüyle belirlenmelidir."}
      fields={[
        { key: "ph", label: "pH", type: "number", step: 0.1, min: 4 },
        { key: "tds_mgL", label: "Toplam Çözünmüş Katı TDS (mg/L)", type: "number", step: 10, min: 10 },
        { key: "sicaklik_C", label: "Su Sıcaklığı (°C)", type: "number", step: 5, min: 0 },
        { key: "kalsiyumSertligi_mgL", label: "Kalsiyum Sertliği (mg/L CaCO3)", type: "number", step: 10, min: 1 },
        { key: "alkalinite_mgL", label: "Alkalinite (mg/L CaCO3)", type: "number", step: 10, min: 1 },
      ]}
      defaults={{ ph: 7.5, tds_mgL: 320, sicaklik_C: 25, kalsiyumSertligi_mgL: 150, alkalinite_mgL: 120 }}
      mainUnit={"LSI"}
      mainValueKey={"lsi"}
      mainDecimals={2}
      intermediateLabels={{
        "A": "A (TDS)",
        "B": "B (sıcaklık)",
        "C": "C (kalsiyum)",
        "D": "D (alkalinite)",
        "pHs": "Doygunluk pHs",
      }}
    />
  );
}
