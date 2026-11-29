"use client";

import { ikiDogrultuluDosemeGrashof } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function IkiDogrultuluDosemeGrashofPage() {
  return (
    <CalcPage
      module={ikiDogrultuluDosemeGrashof}
      standardsLabel={"Grashof yaklaşımı (TS 500 §11.3)"}
      description={"Dört kenarı basit mesnetli dikdörtgen döşemede yükün iki doğrultuya paylaşımını ve doğrultu başına orta açıklık momentlerini hesaplar."}
      formula={"qx = q·ly⁴/(lx⁴+ly⁴);  qy = q − qx;  Mx = qx·lx²/8;  My = qy·ly²/8"}
      engineeringNote={"Burulma ve sürekli kenar etkisi ihmal edildiği için momentler gerçek plak çözümüne göre muhafazakârdır. Sürekli döşemelerde TS 500 katsayı tabloları (veya Marcus/Czerny) kullanılmalıdır. ly/lx > 2 ise döşeme tek doğrultulu hesaplanır."}
      fields={[
        { key: "lx_m", label: "Kısa Kenar lx (m)", type: "number", step: 0.1, min: 0.1 },
        { key: "ly_m", label: "Uzun Kenar ly (m)", type: "number", step: 0.1, min: 0.1 },
        { key: "q_kNm2", label: "Tasarım Yükü q (kN/m²)", type: "number", step: 0.5, min: 0.1 },
      ]}
      defaults={{ lx_m: 4, ly_m: 6, q_kNm2: 10 }}
      mainUnit={"kNm/m"}
      mainValueKey={"Mx_kNm"}
      mainDecimals={2}
      intermediateLabels={{
        "qx_kNm2": "Kısa doğrultu yükü qx (kN/m²)",
        "qy_kNm2": "Uzun doğrultu yükü qy (kN/m²)",
        "My_kNm": "Uzun doğrultu momenti My (kNm/m)",
        "ly_lx": "ly/lx",
      }}
    />
  );
}
