"use client";

import { asenkronMotorKlossTork } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function AsenkronMotorKlossTorkPage() {
  return (
    <CalcPage
      module={asenkronMotorKlossTork}
      standardsLabel={"Kloss formülü / IEC 60034-1"}
      description={"Anma momenti, anma kayması ve devrilme momenti oranından Kloss formülüyle istenen kaymadaki momenti ve kalkış momentini hesaplar."}
      formula={"sk = sn·(λ + √(λ²−1));  T = 2·Tmaks/(s/sk + sk/s);  Tmaks = λ·Tn"}
      engineeringNote={"Stator direnci ve doyma etkileri ihmal edilen basitleştirilmiş eğridir; kalkış momenti gerçekte katalog değerinden sapabilir. Yük momenti eğrisi ve gerilim düşümü (T ∝ U²) ayrıca kontrol edilmelidir."}
      fields={[
        { key: "Tn_Nm", label: "Anma Momenti Tn (Nm)", type: "number", step: 1, min: 0.1 },
        { key: "sn", label: "Anma Kayması sn (0–1)", type: "number", step: 0.005, min: 0.001 },
        { key: "lambda", label: "Devrilme Oranı λ = Tmaks/Tn", type: "number", step: 0.1, min: 1.01 },
        { key: "s", label: "Sorgulanan Kayma s (0–1)", type: "number", step: 0.01, min: 0.001 },
      ]}
      defaults={{ Tn_Nm: 100, sn: 0.04, lambda: 2.5, s: 0.2 }}
      mainUnit={"Nm"}
      mainValueKey={"T_Nm"}
      mainDecimals={1}
      intermediateLabels={{
        "sk": "Kritik kayma sk",
        "Tmaks_Nm": "Devrilme momenti Tmaks (Nm)",
        "T_Tmaks": "T/Tmaks",
        "Tkalkis_Nm": "Kalkış momenti (s = 1) (Nm)",
        "Tkalkis_Tn": "Kalkış/anma momenti",
      }}
    />
  );
}
