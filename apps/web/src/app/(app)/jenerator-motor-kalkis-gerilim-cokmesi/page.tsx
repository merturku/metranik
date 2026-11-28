"use client";

import { jeneratorMotorKalkisGerilimCokmesi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function JeneratorMotorKalkisGerilimCokmesiPage() {
  return (
    <CalcPage
      module={jeneratorMotorKalkisGerilimCokmesi}
      standardsLabel={"Empedans bölücü modeli; ISO 8528-5"}
      description={"Jeneratör beslemesinde bir motor direkt yolverdiğinde terminal gerilim çökmesini hesaplar."}
      formula={"Sst = Pm/(η·cosφ)·(Ist/In);  çökme = x''d·Sst/(Sg + x''d·Sst)"}
      engineeringNote={"Jeneratör geçici reaktansı x''d üretici kataloğundan alınır (tipik 0,12–0,20 pu). Model kararlı durumda empedans bölücüdür; AVR ve regülatör davranışı, yük sıralaması ve tepe anlık yük adımı dahil değildir. İzin verilen çökme yük hassasiyetine göre belirlenir (kontaktör tutma gerilimi genelde > %85)."}
      fields={[
        { key: "jeneratorGucu_kVA", label: "Jeneratör Gücü (kVA)", type: "number", step: 25, min: 1 },
        { key: "gecici_reaktans_xd2_pu", label: "Geçici Reaktans x''d (pu)", type: "number", step: 0.01, min: 0.05 },
        { key: "motorGucu_kW", label: "Motor Mil Gücü (kW)", type: "number", step: 5, min: 0.1 },
        { key: "motorVerimi", label: "Motor Verimi", type: "number", step: 0.01, min: 0.5 },
        { key: "motorCosfi", label: "Motor cosφ", type: "number", step: 0.01, min: 0.3 },
        { key: "kalkisAkimOrani", label: "Kalkış Akım Oranı Ist/In", type: "number", step: 0.5, min: 2 },
        { key: "izinVerilenCokme_yuzde", label: "İzin Verilen Çökme (%)", type: "number", step: 1, min: 1 },
      ]}
      defaults={{ jeneratorGucu_kVA: 250, gecici_reaktans_xd2_pu: 0.15, motorGucu_kW: 55, motorVerimi: 0.93, motorCosfi: 0.88, kalkisAkimOrani: 6, izinVerilenCokme_yuzde: 20 }}
      mainUnit={"%"}
      mainValueKey={"gerilimCokmesi_yuzde"}
      mainDecimals={1}
      intermediateLabels={{
        "calisma_gorunur_gucu_kVA": "Çalışma görünür gücü (kVA)",
        "kalkis_gorunur_gucu_kVA": "Kalkış görünür gücü (kVA)",
        "kalkis_jenerator_orani": "Kalkış/Jeneratör oranı",
        "motor_gerilimi_pu": "Motor gerilimi (pu)",
      }}
    />
  );
}
