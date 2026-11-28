"use client";

import { motorTermikRoleAyari } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function MotorTermikRoleAyariPage() {
  return (
    <CalcPage
      module={motorTermikRoleAyari}
      standardsLabel={"IEC 60947-4-1"}
      description={"Motor gücünden anma akımını bulur, yolverme tipine göre termik aşırı yük rölesi ayar akımını ve röle aralığına uygunluğunu kontrol eder."}
      formula={"In = P/(√3·U·η·cosφ); Ir = k·In (doğrudan) veya k·In/√3 (yıldız-üçgen)"}
      engineeringNote={"Ayar genellikle motor etiket akımına yapılır; servis faktörü > 1 olan motorlarda üretici izin verdiği ölçüde 1,0–1,15 arası katsayı kullanılabilir. Yıldız-üçgende röle sargı (faz) akımına ayarlanır. Verim ve cosφ yerine mümkünse etiket akımını esas alın."}
      fields={[
        { key: "motorGucu_kW", label: "Motor Gücü (kW)", type: "number", step: 1, min: 0.1 },
        { key: "hatGerilimi_V", label: "Hat Gerilimi (V)", type: "number", step: 10, min: 1 },
        { key: "verim", label: "Verim (0–1)", type: "number", step: 0.01, min: 0.1 },
        { key: "cosPhi", label: "cosφ", type: "number", step: 0.01, min: 0.1 },
        {
          key: "yolVerme",
          label: "Yolverme Tipi",
          type: "select",
          options: [
            { value: "dogrudan", label: "Doğrudan yolverme" },
            { value: "yildiz-ucgen", label: "Yıldız-üçgen (faz akımına ayar)" },
          ],
        },
        { key: "ayarKatsayisi", label: "Ayar Katsayısı k", type: "number", step: 0.01, min: 0.8 },
        { key: "roleMin_A", label: "Röle Alt Sınır (A)", type: "number", step: 1, min: 0.1 },
        { key: "roleMax_A", label: "Röle Üst Sınır (A)", type: "number", step: 1, min: 0.1 },
      ]}
      defaults={{ motorGucu_kW: 11, hatGerilimi_V: 400, verim: 0.9, cosPhi: 0.85, yolVerme: "dogrudan", ayarKatsayisi: 1, roleMin_A: 17, roleMax_A: 25 }}
      mainUnit={"A"}
      mainValueKey={"ayarAkimi_A"}
      mainDecimals={2}
      intermediateLabels={{
        "motor_anma_akimi_A": "Motor anma akımı (A)",
        "bolen": "Yolverme bölenı",
        "role_araligi_A": "Röle aralığı (A)",
      }}
    />
  );
}
