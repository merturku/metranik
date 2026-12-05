"use client";

import { kesitCatlamisAtaletIcr } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KesitCatlamisAtaletIcrPage() {
  return (
    <CalcPage
      module={kesitCatlamisAtaletIcr}
      standardsLabel={"Elastik çatlamış kesit teorisi"}
      description={"Tek donatılı dikdörtgen kesit için nötr eksen derinliğini ve çatlamış kesit atalet momentini hesaplar."}
      formula={"b·x²/2 = n·As·(d − x);  Icr = b·x³/3 + n·As·(d − x)²;  n = Es/Ec"}
      engineeringNote={"Yalnız çekme donatılı, doğrusal elastik davranış varsayılır; basınç donatısı ve normal kuvvet yoktur. Sonuç Branson Etkin Atalet Momenti modülünün Icr girdisi olarak kullanılabilir."}
      fields={[
        { key: "b_mm", label: "Genişlik b (mm)", type: "number", min: 1 },
        { key: "d_mm", label: "Faydalı Yükseklik d (mm)", type: "number", min: 1 },
        { key: "As_mm2", label: "Çekme Donatısı As (mm²)", type: "number", min: 1 },
        { key: "Es_MPa", label: "Çelik E (MPa)", type: "number", min: 1 },
        { key: "Ec_MPa", label: "Beton E (MPa)", type: "number", min: 1 },
      ]}
      defaults={{ b_mm: 300, d_mm: 450, As_mm2: 1000, Es_MPa: 200000, Ec_MPa: 30000 }}
      mainUnit={"mm⁴"}
      mainValueKey={"Icr_mm4"}
      mainDecimals={0}
      intermediateLabels={{
        "n_modular_oran": "Modüler oran n",
        "x_notr_eksen_mm": "Nötr eksen x (mm)",
        "x_d_orani": "x/d",
        "Icr_cm4": "Icr (cm⁴)",
      }}
    />
  );
}
