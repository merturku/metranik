"use client";

import { evKucukRuzgarTurbiniGucu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvKucukRuzgarTurbiniGucuPage() {
  return (
    <CalcPage
      module={evKucukRuzgarTurbiniGucu}
      standardsLabel={"P = ½ρAv³Cp (Betz)"}
      description={"Rotor çapı, rüzgâr hızı ve güç katsayısından küçük rüzgâr türbininin elektriksel çıkış gücünü ve Betz sınırı kontrolünü hesaplar."}
      formula={"P = ½·ρ·A·v³·Cp·η;  A = π/4·D²;  Cp ≤ 16/27"}
      engineeringNote={"Güç rüzgâr hızının küpüyle değiştiği için ortalama hızla yıllık enerji hesaplanamaz; Weibull dağılımı veya üretici güç eğrisi gerekir. Bina yakınında türbülans nedeniyle gerçek verim düşüktür."}
      fields={[
        { key: "rotorCapi_m", label: "Rotor Çapı D (m)", type: "number", step: 0.1, min: 0.1 },
        { key: "ruzgarHizi_ms", label: "Rüzgâr Hızı v (m/s)", type: "number", step: 0.5, min: 0.1 },
        { key: "Cp", label: "Güç Katsayısı Cp", type: "number", step: 0.01, min: 0.01 },
        { key: "verimJenerator", label: "Jeneratör/İnvertör Verimi", type: "number", step: 0.01, min: 0.1 },
        { key: "yogunluk_kgm3", label: "Hava Yoğunluğu (kg/m³)", type: "number", step: 0.01, min: 0.5 },
      ]}
      defaults={{ rotorCapi_m: 3, ruzgarHizi_ms: 8, Cp: 0.35, verimJenerator: 0.9, yogunluk_kgm3: 1.225 }}
      mainUnit={"W"}
      mainValueKey={"P_W"}
      mainDecimals={0}
      intermediateLabels={{
        "supurmeAlani_m2": "Süpürme alanı (m²)",
        "ruzgarGucu_W": "Rüzgârın toplam gücü (W)",
        "betzSiniriGuc_W": "Betz sınırındaki güç (W)",
        "gunlukEnerjiSabitHizda_kWh": "Günlük enerji, sabit hızda (kWh)",
      }}
    />
  );
}
