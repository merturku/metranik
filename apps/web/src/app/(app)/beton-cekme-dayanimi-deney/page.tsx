"use client";

import { betonCekmeDayanimiDeney } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BetonCekmeDayanimiDeneyPage() {
  return (
    <CalcPage
      module={betonCekmeDayanimiDeney}
      standardsLabel={"TS EN 12390-5/-6"}
      description={"Yarmada çekme veya eğilmede çekme deney yükünden betonun çekme dayanımını ve Eurocode 2 eşdeğer fctm değerini hesaplar."}
      formula={"fct,sp = 2F/(π·L·d);  fcf = 3Fl/(2·d1·d2²) (3 nokta) veya Fl/(d1·d2²) (4 nokta)"}
      engineeringNote={"Yarmada: ölçü 1 = numune boyu L, ölçü 2 = çap/kenar d. Eğilmede: ölçü 1 = genişlik d1, ölçü 2 = yükseklik d2, açıklık l girilmelidir. fctm ≈ 0,9·fct,sp (EC2 §3.1.2) ve eğilme için h düzeltmesi (§3.1.8) bilgi amaçlıdır."}
      fields={[
        { key: "deneyTipi", label: "Deney Tipi", type: "select", options: [{ value: "yarma", label: "Yarmada çekme (silindir/küp)" }, { value: "egilme3", label: "Eğilmede çekme, 3 noktalı" }, { value: "egilme4", label: "Eğilmede çekme, 4 noktalı" }] },
        { key: "kirilmaYuku_kN", label: "Kırılma Yükü F (kN)", type: "number", step: 1, min: 0.1 },
        { key: "olcu1_mm", label: "Ölçü 1 (mm)", type: "number", step: 10, min: 1 },
        { key: "olcu2_mm", label: "Ölçü 2 (mm)", type: "number", step: 10, min: 1 },
        { key: "aciklik_mm", label: "Mesnet Açıklığı l (mm, yalnız eğilme)", type: "number", step: 10, min: 0 },
      ]}
      defaults={{ deneyTipi: "yarma", kirilmaYuku_kN: 150, olcu1_mm: 300, olcu2_mm: 150, aciklik_mm: 0 }}
      mainUnit={"MPa"}
      mainValueKey={"cekmeDayanimi_MPa"}
      mainDecimals={2}
      intermediateLabels={{
        "fctm_yaklasik_MPa": "fctm ≈ 0,9·fct,sp (MPa)",
        "fctm_h_duzeltmeli_MPa": "fctm (h düzeltmeli) (MPa)",
        "h_katsayisi": "h katsayısı",
      }}
    />
  );
}
