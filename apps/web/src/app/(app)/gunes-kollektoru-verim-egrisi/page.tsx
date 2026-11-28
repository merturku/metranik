"use client";

import { gunesKollektoruVerimEgrisi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function GunesKollektoruVerimEgrisiPage() {
  return (
    <CalcPage
      module={gunesKollektoruVerimEgrisi}
      standardsLabel={"ISO 9806"}
      description={"Kollektör test katsayılarından (η0, a1, a2) işletme sıcaklığı ve ışınıma göre anlık verimi ve faydalı ısıyı hesaplar."}
      formula={"η = η₀ − a₁·(Tm−Ta)/G − a₂·(Tm−Ta)²/G"}
      engineeringNote={"η0, a1 ve a2 kollektör test raporundan (ISO 9806 / Solar Keymark) alınır; modül tablo gömmez. Verim ortalama akışkan sıcaklığına göre verilmiş (Tm) katsayılarla ve gelen ışınım G ile geçerlidir; geliş açısı düzeltmesi (IAM) ve rüzgâr etkisi dahil değildir. Durgunluk ΔT'si η = 0 koşulundan hesaplanır."}
      fields={[
        { key: "eta0", label: "Optik Verim η₀", type: "number", step: 0.01, min: 0.3 },
        { key: "a1_W_m2K", label: "a₁ (W/m²K)", type: "number", step: 0.1, min: 0 },
        { key: "a2_W_m2K2", label: "a₂ (W/m²K²)", type: "number", step: 0.001, min: 0 },
        { key: "ortalamaAkiskanSicakligi_C", label: "Ortalama Akışkan Sıcaklığı Tm (°C)", type: "number", step: 1 },
        { key: "ortamSicakligi_C", label: "Ortam Sıcaklığı Ta (°C)", type: "number", step: 1 },
        { key: "isinim_W_m2", label: "Işınım G (W/m²)", type: "number", step: 50, min: 1 },
      ]}
      defaults={{ eta0: 0.8, a1_W_m2K: 4, a2_W_m2K2: 0.01, ortalamaAkiskanSicakligi_C: 60, ortamSicakligi_C: 20, isinim_W_m2: 800 }}
      mainUnit={""}
      mainValueKey={"verim"}
      mainDecimals={3}
      intermediateLabels={{
        sicaklik_farki_K: "Sıcaklık farkı Tm−Ta (K)",
        ham_verim: "Ham verim",
        faydali_isi_W_m2: "Faydalı ısı (W/m²)",
        durgunluk_sicaklik_farki_K: "Durgunluk ΔT (K)",
      }}
    />
  );
}
