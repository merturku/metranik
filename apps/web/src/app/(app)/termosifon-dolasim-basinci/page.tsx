"use client";

import { termosifonDolasimBasinci } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function TermosifonDolasimBasinciPage() {
  return (
    <CalcPage
      module={termosifonDolasimBasinci}
      standardsLabel={"Δp = g·h·Δρ (Tanaka 2001)"}
      description={"Gidiş/dönüş suyu yoğunluk farkı ve ısıtıcı–radyatör kot farkından doğal sirkülasyon basıncını hesaplar."}
      formula={"Δp = g·h·(ρdönüş − ρgidiş);  ρ(T) Tanaka (2001)"}
      engineeringNote={"Yerçekimi sistemlerinde ve pompa arızasında çalışabilirlik ön kontrolüdür; elde edilen basınç boru ve armatür kayıplarını karşılamalıdır. Yükseklik, ısıtıcı orta noktası ile soğutucu orta noktası arasındaki düşey mesafedir."}
      fields={[
        { key: "tgidis_C", label: "Gidiş Sıcaklığı (°C)", type: "number", step: 5, min: 1 },
        { key: "tdonus_C", label: "Dönüş Sıcaklığı (°C)", type: "number", step: 5, min: 1 },
        { key: "yukseklik_m", label: "Kot Farkı h (m)", type: "number", step: 0.5, min: 0.1 },
      ]}
      defaults={{ tgidis_C: 80, tdonus_C: 60, yukseklik_m: 5 }}
      mainUnit={"Pa"}
      mainValueKey={"dp_Pa"}
      mainDecimals={0}
      intermediateLabels={{
        "rho_gidis_kgm3": "Gidiş yoğunluğu (kg/m³)",
        "rho_donus_kgm3": "Dönüş yoğunluğu (kg/m³)",
        "delta_rho_kgm3": "Yoğunluk farkı (kg/m³)",
        "dp_mmSS": "Basınç (mmSS)",
      }}
    />
  );
}
