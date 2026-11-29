"use client";

import { solHavaSicakligi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function SolHavaSicakligiPage() {
  return (
    <CalcPage
      module={solHavaSicakligi}
      standardsLabel={"ASHRAE Fundamentals (sol-air)"}
      description={"Güneş ışınımı ve gökyüzü ışınım kaybını dış hava sıcaklığıyla eşdeğer tek bir sıcaklığa indirger; dış duvar/çatı soğutma yükü hesabının girdisi."}
      formula={"Te = To + α·It/ho − ε·ΔR/ho;  q = U·(Te − Ti)"}
      engineeringNote={"ΔR gökyüzü uzun dalga kaybı yatay yüzeyde ≈ 63 W/m², düşey yüzeyde 0 alınır (ASHRAE). ho tipik 17 W/m²K. Kararlı hal ısı akışıdır; ısıl kütle gecikmesi ve sönümlenmesi (CLTD/RTS) dahil değildir."}
      fields={[
        { key: "disHavaSicakligi_C", label: "Dış Hava Sıcaklığı (°C)", type: "number", step: 1, min: -60 },
        { key: "yuzeyAbsorptivitesi", label: "Yüzey Absorptivitesi α", type: "number", step: 0.05, min: 0 },
        { key: "yuzeyEmisivitesi", label: "Yüzey Emisivitesi ε", type: "number", step: 0.05, min: 0 },
        { key: "gunesIsinimi_Wm2", label: "Yüzeye Gelen Toplam Güneş Işınımı (W/m²)", type: "number", step: 50, min: 0 },
        { key: "disTasinimKatsayisi_Wm2K", label: "Dış Taşınım+Işınım Katsayısı ho (W/m²K)", type: "number", step: 1, min: 1 },
        { key: "yuzeyYonu", label: "Yüzey Yönü", type: "select", options: [{ value: "dusey", label: "Düşey (duvar)" }, { value: "yatay", label: "Yatay (çatı)" }] },
        { key: "uDegeri_Wm2K", label: "U Değeri (W/m²K)", type: "number", step: 0.05, min: 0 },
        { key: "icSicaklik_C", label: "İç Sıcaklık (°C)", type: "number", step: 1, min: -20 },
      ]}
      defaults={{ disHavaSicakligi_C: 35, yuzeyAbsorptivitesi: 0.9, yuzeyEmisivitesi: 0.9, gunesIsinimi_Wm2: 800, disTasinimKatsayisi_Wm2K: 17, yuzeyYonu: "dusey", uDegeri_Wm2K: 0.5, icSicaklik_C: 24 }}
      mainUnit={"°C"}
      mainValueKey={"solHavaSicakligi_C"}
      mainDecimals={1}
      intermediateLabels={{
        "gunesTerimi_K": "Güneş terimi (K)",
        "uzunDalgaTerimi_K": "Uzun dalga terimi (K)",
        "sicaklikFarki_K": "Te − To (K)",
        "isiAkisi_Wm2": "Isı akışı q (W/m²)",
      }}
    />
  );
}
