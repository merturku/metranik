"use client";

import { vanaKavitasyonIndeksi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function VanaKavitasyonIndeksiPage() {
  return (
    <CalcPage
      module={vanaKavitasyonIndeksi}
      standardsLabel={"ISA-RP75.23 / IEC 60534-8-4"}
      description={"Vana giriş/çıkış mutlak basıncı ve buhar basıncından kavitasyon indeksi σ hesaplar ve kavitasyon riskini sınıflandırır."}
      formula={"σ = (P1 − Pv)/(P1 − P2)"}
      engineeringNote={"Basınçlar mutlak (bar abs) girilmelidir. σ eşikleri (2,5 / 1,5) pratik değerlerdir; vana tipine göre kritik σ üreticiden alınmalıdır. Buhar basıncı akışkan sıcaklığına bağlıdır (20 °C suda ≈ 0,0234 bar abs)."}
      fields={[
        { key: "girisBasinci_barAbs", label: "Giriş Basıncı P1 (bar abs)", type: "number", step: 0.5, min: 0.01 },
        { key: "cikisBasinci_barAbs", label: "Çıkış Basıncı P2 (bar abs)", type: "number", step: 0.5, min: 0 },
        { key: "buharBasinci_barAbs", label: "Buhar Basıncı Pv (bar abs)", type: "number", step: 0.01, min: 0 },
      ]}
      defaults={{ girisBasinci_barAbs: 5, cikisBasinci_barAbs: 2.4, buharBasinci_barAbs: 0.0234 }}
      mainUnit={"σ"}
      mainValueKey={"kavitasyonIndeksi"}
      mainDecimals={2}
      intermediateLabels={{
        "basincDusumu_bar": "Basınç düşümü (bar)",
        "netBasinc_bar": "P1 − Pv (bar)",
      }}
    />
  );
}
