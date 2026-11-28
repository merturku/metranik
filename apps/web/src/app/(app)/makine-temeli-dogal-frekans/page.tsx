"use client";

import { makineTemeliDogalFrekans } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function MakineTemeliDogalFrekansPage() {
  return (
    <CalcPage
      module={makineTemeliDogalFrekans}
      standardsLabel={"Richart-Hall-Woods; Gazetas"}
      description={"Zemin üzerindeki makine temelinin düşey doğal frekansını ve işletme frekansına göre rezonans yakınlığını hesaplar."}
      formula={"r0 = √(A/π);  Kz = 4·G·r0/(1 − ν);  fn = (1/2π)·√(Kz/m);  r = fişletme/fn"}
      engineeringNote={"Rijit dairesel temel ve yarı sonsuz elastik zemin varsayılır; dikdörtgen temel eşdeğer daireyle yaklaşıklanır. G düşük birim şekil değiştirme için (Vs'den G = ρVs²) alınmalıdır, yüksek genlikli titreşimde etkin G daha düşüktür. Sönüm ve yatay/sallanma modları dahil değildir; kritik makinelerde dinamik analiz yapın."}
      fields={[
        { key: "kayma_modulu_MPa", label: "Zemin Kayma Modülü G (MPa)", type: "number", step: 5, min: 0.1 },
        { key: "poisson", label: "Poisson Oranı ν", type: "number", step: 0.05, min: 0 },
        { key: "temelAlani_m2", label: "Temel Taban Alanı (m²)", type: "number", step: 1, min: 0.1 },
        { key: "toplamKutle_ton", label: "Toplam Kütle: Temel + Makine (ton)", type: "number", step: 1, min: 0.1 },
        { key: "isletmeDevri_dev_dk", label: "İşletme Devri (dev/dk)", type: "number", step: 100, min: 1 },
      ]}
      defaults={{ kayma_modulu_MPa: 40, poisson: 0.3, temelAlani_m2: 7.07, toplamKutle_ton: 20, isletmeDevri_dev_dk: 1500 }}
      mainUnit={"Hz"}
      mainValueKey={"dogalFrekans_Hz"}
      mainDecimals={1}
      intermediateLabels={{
        "esdeger_yaricap_m": "Eşdeğer yarıçap r0 (m)",
        "duseyRijitlik_kN_m": "Düşey rijitlik Kz (kN/m)",
        "isletme_frekansi_Hz": "İşletme frekansı (Hz)",
        "frekans_orani": "Frekans oranı",
      }}
    />
  );
}
