"use client";

import { evRuzgarDogalHavalandirma } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvRuzgarDogalHavalandirmaPage() {
  return (
    <CalcPage
      module={evRuzgarDogalHavalandirma}
      standardsLabel={"ASHRAE Fundamentals Böl. 16"}
      description={"Rüzgâr hızı ve iki açıklığın alanından çapraz havalandırma debisini ve saatlik hava değişim sayısını hesaplar."}
      formula={"Q = Cv·Aeff·U;  Aeff = A1·A2/√(A1² + A2²)"}
      engineeringNote={"Cv rüzgâra dik açıklıklarda 0,5–0,6, eğik rüzgârda 0,25–0,35 aralığındadır (orta değerler kullanılır). Rüzgâr hızı bina yüksekliğindeki yerel hızdır; baca etkisi ayrı modüldedir."}
      fields={[
        { key: "ruzgar_ms", label: "Rüzgâr Hızı U (m/s)", type: "number", step: 0.5, min: 0.1 },
        { key: "acik1_m2", label: "Giriş Açıklığı A1 (m²)", type: "number", step: 0.1, min: 0.01 },
        { key: "acik2_m2", label: "Çıkış Açıklığı A2 (m²)", type: "number", step: 0.1, min: 0.01 },
        { key: "yon", label: "Rüzgâr Yönü", type: "select", options: [{ value: "dik", label: "Açıklıklara dik (Cv 0,55)" }, { value: "capraz", label: "Eğik/çapraz (Cv 0,30)" }] },
        { key: "hacim_m3", label: "Oda Hacmi (m³)", type: "number", step: 10, min: 1 },
      ]}
      defaults={{ ruzgar_ms: 3, acik1_m2: 1, acik2_m2: 1, yon: "dik", hacim_m3: 100 }}
      mainUnit={"m³/s"}
      mainValueKey={"Q_m3s"}
      mainDecimals={2}
      intermediateLabels={{
        "Cv": "Cv",
        "A_etkin_m2": "Etkin açıklık (m²)",
        "debi_m3h": "Debi (m³/h)",
        "hava_degisim_ACH": "Hava değişimi (1/h)",
      }}
    />
  );
}
