"use client";

import { evSeraIsitmaYuku } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvSeraIsitmaYukuPage() {
  return (
    <CalcPage
      module={evSeraIsitmaYuku}
      standardsLabel={"Kararlı hal iletim + hava değişimi"}
      description={"Sera kaplama kaybı ve hava değişiminden tasarım ısıtma yükünü, gece perdesi etkisiyle birlikte hesaplar."}
      formula={"Q = [U·A·(1 − r) + 0,34·n·V]·(Ti − Te)"}
      engineeringNote={"Zemin kaybı, rüzgâr etkisi ve yoğuşma gizli ısısı basitleştirilmiştir. Bitki türüne göre iç sıcaklık seçilir; tek cam U ≈ 5–6, çift katman polikarbonat/plastik ≈ 2,5–3,5 W/m²K civarındadır (ürün verisini kullanın)."}
      fields={[
        { key: "kaplamaAlani_m2", label: "Kaplama Alanı (m²)", type: "number", step: 10, min: 1 },
        { key: "kaplamaU_Wm2K", label: "Kaplama U (W/m²K)", type: "number", step: 0.1, min: 0.1 },
        { key: "seraHacmi_m3", label: "Sera Hacmi (m³)", type: "number", step: 10, min: 1 },
        { key: "havaDegisimi_1h", label: "Hava Değişimi (1/h)", type: "number", step: 0.1, min: 0 },
        { key: "perdeAzalmasi_oran", label: "Gece Perdesi Kayıp Azalması (0–0,8)", type: "number", step: 0.05, min: 0 },
        { key: "icSicaklik_C", label: "İç Tasarım Sıcaklığı (°C)", type: "number", step: 1, min: -10 },
        { key: "disSicaklik_C", label: "Dış Tasarım Sıcaklığı (°C)", type: "number", step: 1, min: -40 },
        { key: "zeminAlani_m2", label: "Zemin Alanı (m²)", type: "number", step: 10, min: 1 },
      ]}
      defaults={{ kaplamaAlani_m2: 150, kaplamaU_Wm2K: 3, seraHacmi_m3: 300, havaDegisimi_1h: 1, perdeAzalmasi_oran: 0, icSicaklik_C: 15, disSicaklik_C: -5, zeminAlani_m2: 100 }}
      mainUnit={"kW"}
      mainValueKey={"isitmaYuku_kW"}
      mainDecimals={2}
      intermediateLabels={{
        "iletimKatsayisi_WK": "İletim UA (W/K)",
        "havaDegisimiKatsayisi_WK": "Hava değişimi (W/K)",
        "deltaT_K": "ΔT (K)",
        "birimAlanYuku_Wm2": "Birim alan yükü (W/m²)",
      }}
    />
  );
}
