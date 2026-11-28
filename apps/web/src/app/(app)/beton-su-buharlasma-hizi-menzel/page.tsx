"use client";

import { betonSuBuharlasmaHiziMenzel } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BetonSuBuharlasmaHiziMenzelPage() {
  return (
    <CalcPage
      module={betonSuBuharlasmaHiziMenzel}
      standardsLabel={"ACI 305R (Menzel)"}
      description={"Sıcak/rüzgârlı havada taze beton yüzeyinden su buharlaşma hızını hesaplar ve plastik rötre çatlağı riskini değerlendirir."}
      formula={"E = 5·[(Tc+18)^2,5 − r·(Ta+18)^2,5]·(V+4)·10⁻⁶  (kg/m²/h)"}
      engineeringNote={"Rüzgâr hızı km/h, bağıl nem r = %/100'dür. 1,0 kg/m²/h üstü plastik rötre çatlağı için kritik kabul edilir (bazı şartnamelerde 0,5). Eşikleri şartnamenizden teyit edin; rüzgâr perdesi, buğulama ve erken kür bu riski azaltır."}
      fields={[
        { key: "betonSicakligi_C", label: "Beton Sıcaklığı (°C)", type: "number", step: 1, min: -10 },
        { key: "havaSicakligi_C", label: "Hava Sıcaklığı (°C)", type: "number", step: 1, min: -10 },
        { key: "bagilNem_pct", label: "Bağıl Nem (%)", type: "number", step: 5, min: 0 },
        { key: "ruzgarHizi_kmh", label: "Rüzgâr Hızı (km/h)", type: "number", step: 5, min: 0 },
      ]}
      defaults={{ betonSicakligi_C: 30, havaSicakligi_C: 30, bagilNem_pct: 50, ruzgarHizi_kmh: 20 }}
      mainUnit={"kg/m²/h"}
      mainValueKey={"buharlasmaHizi_kgm2h"}
      mainDecimals={2}
      intermediateLabels={{
        "beton_terimi": "(Tc+18)^2,5",
        "hava_terimi_x_nem": "r·(Ta+18)^2,5",
        "ruzgar_carpani": "V + 4",
      }}
    />
  );
}
