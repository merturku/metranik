"use client";

import { aydinlatmaUniformiteKontrolu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function AydinlatmaUniformiteKontroluPage() {
  return (
    <CalcPage
      module={aydinlatmaUniformiteKontrolu}
      standardsLabel={"TS EN 12464-1"}
      description={"Ölçülen/hesaplanan en düşük, ortalama ve en yüksek aydınlıktan Uo ve Ud düzgünlüğünü hesaplar, gerekli değerlerle karşılaştırır."}
      formula={"Uo = Emin/Eort;  Ud = Emin/Emaks"}
      engineeringNote={"Görev alanında Uo ≥ 0,6, yakın çevrede ≥ 0,4 tipiktir; faaliyete göre TS EN 12464-1 tablosundan teyit edin. Ölçüm ızgarası EN 12464-1/EN 12193 kurallarına göre seçilmelidir."}
      fields={[
        { key: "eMin_lx", label: "En Düşük Aydınlık Emin (lx)", type: "number", step: 10, min: 1 },
        { key: "eOrt_lx", label: "Ortalama Aydınlık Eort (lx)", type: "number", step: 10, min: 1 },
        { key: "eMaks_lx", label: "En Yüksek Aydınlık Emaks (lx)", type: "number", step: 10, min: 1 },
        { key: "gerekliEort_lx", label: "Gerekli Ortalama Aydınlık (lx)", type: "number", step: 50, min: 1 },
        { key: "gerekliUo", label: "Gerekli Uo", type: "number", step: 0.05, min: 0.05 },
      ]}
      defaults={{ eMin_lx: 420, eOrt_lx: 600, eMaks_lx: 750, gerekliEort_lx: 500, gerekliUo: 0.6 }}
      mainUnit={"Uo"}
      mainValueKey={"uniformite"}
      mainDecimals={2}
      intermediateLabels={{
        "Ud": "Ud = Emin/Emaks",
        "ortalamaOrani": "Eort / gerekli",
        "uniformiteOrani": "Uo / gerekli",
      }}
    />
  );
}
