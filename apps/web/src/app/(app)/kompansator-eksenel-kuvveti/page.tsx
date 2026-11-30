"use client";

import { kompansatorEksenelKuvveti } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KompansatorEksenelKuvvetiPage() {
  return (
    <CalcPage
      module={kompansatorEksenelKuvveti}
      standardsLabel={"EJMA / TS EN 14917"}
      description={"Körüklü genleşme kompansatörünün ankraj ve kılavuz noktalarına ilettiği eksenel kuvveti (basınç itmesi + yay direnci) hesaplar."}
      formula={"F = P·A_eff + k·δ;  A_eff = π/4·D_eff²"}
      engineeringNote={"A_eff ve yay katsayısı üretici kataloğundan alınmalıdır; ana ankrajlar basınç itmesini, ara ankrajlar yalnız yay + sürtünme kuvvetini taşır. Kılavuz aralıkları ve burkulma kontrolü ayrıca yapılmalıdır."}
      fields={[
        { key: "basinc_bar", label: "Tasarım/Test Basıncı (bar)", type: "number", step: 0.5, min: 0.1 },
        { key: "Deff_mm", label: "Etkin Körük Çapı D_eff (mm)", type: "number", step: 10, min: 1 },
        { key: "yayKatsayisi_Nmm", label: "Eksenel Yay Katsayısı k (N/mm)", type: "number", step: 10, min: 0 },
        { key: "genlesme_mm", label: "Kompanse Edilen Genleşme δ (mm)", type: "number", step: 1, min: 0 },
      ]}
      defaults={{ basinc_bar: 10, Deff_mm: 200, yayKatsayisi_Nmm: 500, genlesme_mm: 20 }}
      mainUnit={"kN"}
      mainValueKey={"F_kN"}
      mainDecimals={2}
      intermediateLabels={{
        "Aeff_cm2": "Etkin alan A_eff (cm²)",
        "basincItme_kN": "Basınç itme kuvveti (kN)",
        "yayKuvveti_kN": "Yay kuvveti (kN)",
      }}
    />
  );
}
