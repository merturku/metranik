"use client";

import { evNemlendiriciKapasitesi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvNemlendiriciKapasitesiPage() {
  return (
    <CalcPage
      module={evNemlendiriciKapasitesi}
      standardsLabel={"Psikrometri (Magnus)"}
      description={"Dış hava şartları, hava değişimi ve hedef bağıl nemden evde günlük gereken nemlendirme suyu miktarını hesaplar."}
      formula={"ṁsu = V·n·ρ·(W_hedef − W_dış);  W = 0,622·pv/(p − pv)"}
      engineeringNote={"Yalnız havalandırma/sızıntıyla gelen nem farkını hesaplar; iç nem kaynakları (insan, mutfak) ve yüzey nem emilimi ihmal edilmiştir. Yüksek iç nem pencerede yoğuşma/küf riski doğurur; hedef RH dış sıcaklığa göre sınırlanmalıdır."}
      fields={[
        { key: "hacim_m3", label: "Oda/Konut Hacmi (m³)", type: "number", step: 10, min: 1 },
        { key: "havaDegisim_1h", label: "Hava Değişim Sayısı (1/h)", type: "number", step: 0.1, min: 0 },
        { key: "icSicaklik_C", label: "İç Sıcaklık (°C)", type: "number", step: 1, min: -10 },
        { key: "hedefRH_pct", label: "Hedef Bağıl Nem (%)", type: "number", step: 1, min: 1 },
        { key: "disSicaklik_C", label: "Dış Sıcaklık (°C)", type: "number", step: 1, min: -40 },
        { key: "disRH_pct", label: "Dış Bağıl Nem (%)", type: "number", step: 1, min: 0 },
      ]}
      defaults={{ hacim_m3: 100, havaDegisim_1h: 0.5, icSicaklik_C: 21, hedefRH_pct: 45, disSicaklik_C: 0, disRH_pct: 80 }}
      mainUnit={"L/gün"}
      mainValueKey={"litreGun"}
      mainDecimals={1}
      intermediateLabels={{
        "Wic_gkg": "Hedef iç nem oranı (g/kg)",
        "Wdis_gkg": "Dış nem oranı (g/kg)",
        "nemFarki_gkg": "Nem farkı (g/kg)",
        "suDebisi_kgsaat": "Su debisi (kg/saat)",
      }}
    />
  );
}
