"use client";

import { boruKalanOmurKorozyonHizi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BoruKalanOmurKorozyonHiziPage() {
  return (
    <CalcPage
      module={boruKalanOmurKorozyonHizi}
      standardsLabel={"API 570 §7.1"}
      description={"İki ultrasonik kalınlık ölçümünden korozyon hızını, minimum kalınlığa kalan ömrü ve azami muayene aralığını hesaplar."}
      formula={"CR = (t₁ − t₂)/Δyıl;  RL = (t₂ − t_min)/CR;  Muayene aralığı ≤ min(RL/2; 10 yıl)"}
      engineeringNote={"Düzgün (üniform) korozyon varsayılır; çukur korozyonu ve erozyon için en kötü nokta ölçümü kullanın. Gerekli minimum kalınlık ASME B31.3 veya tasarım hesabından gelir. Korozyon hızı sabit kabul edilir; proses değişimi varsa yeniden ölçün. Muayene aralığı kuralı yerel mevzuattan teyit edilmelidir."}
      fields={[
        { key: "oncekiKalinlik_mm", label: "Önceki Ölçüm Kalınlığı (mm)", type: "number", step: 0.1, min: 0.1 },
        { key: "guncelKalinlik_mm", label: "Güncel Ölçüm Kalınlığı (mm)", type: "number", step: 0.1, min: 0.1 },
        { key: "olcumAraligi_yil", label: "Ölçümler Arası Süre (yıl)", type: "number", step: 1, min: 0.1 },
        { key: "gerekliMinKalinlik_mm", label: "Gerekli Min. Kalınlık (mm)", type: "number", step: 0.1, min: 0 },
      ]}
      defaults={{ oncekiKalinlik_mm: 8, guncelKalinlik_mm: 7.2, olcumAraligi_yil: 8, gerekliMinKalinlik_mm: 5 }}
      mainUnit={"yıl"}
      mainValueKey={"kalanOmur_yil"}
      mainDecimals={1}
      intermediateLabels={{
        "korozyon_hizi_mm_yil": "Korozyon hızı (mm/yıl)",
        "kalinlik_marji_mm": "Kalınlık marjı (mm)",
        "azami_muayene_araligi_yil": "Azami muayene aralığı (yıl)",
      }}
    />
  );
}
