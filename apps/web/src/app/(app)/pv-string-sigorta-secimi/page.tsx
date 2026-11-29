"use client";

import { pvStringSigortaSecimi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function PvStringSigortaSecimiPage() {
  return (
    <CalcPage
      module={pvStringSigortaSecimi}
      standardsLabel={"IEC 62548"}
      description={"Paralel string sayısına göre ters akım ve string sigortası ihtiyacını belirler; gPV serisinden anma akımını seçer."}
      formula={"Irev = (n − 1)·Isc;  1,5·Isc ≤ In ≤ min(2,4·Isc; Irm)"}
      engineeringNote={"Katsayılar (1,5 ve 2,4) IEC 62548 standardında verilen aralıktır; modül veri sayfasındaki azami seri sigorta değeri (Irm) esastır. DC sigorta gPV (DC 1000/1500 V) sınıfı olmalıdır. Standart/üretici verisinden teyit edin."}
      fields={[
        { key: "modulIsc_A", label: "Modül Kısa Devre Akımı Isc (A)", type: "number", step: 0.1, min: 0.1 },
        { key: "paralelStringSayisi", label: "Paralel String Sayısı", type: "number", step: 1, min: 1 },
        { key: "modulAzamiSeriSigorta_A", label: "Modül Azami Seri Sigorta Irm (A)", type: "number", step: 1, min: 1 },
      ]}
      defaults={{ modulIsc_A: 10.5, paralelStringSayisi: 4, modulAzamiSeriSigorta_A: 20 }}
      mainUnit={"A"}
      mainValueKey={"sigortaAnma_A"}
      mainDecimals={0}
      intermediateLabels={{
        "tersAkim_A": "Ters akım Irev (A)",
        "korumaGerekli": "Koruma gerekli mi",
        "altSinir_A": "Alt sınır 1,5·Isc (A)",
        "ustSinir_A": "Üst sınır (A)",
      }}
    />
  );
}
