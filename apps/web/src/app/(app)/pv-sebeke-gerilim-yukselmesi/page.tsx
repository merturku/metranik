"use client";

import { pvSebekeGerilimYukselmesi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function PvSebekeGerilimYukselmesiPage() {
  return (
    <CalcPage
      module={pvSebekeGerilimYukselmesi}
      standardsLabel={"Yaklaşık gerilim farkı formülü"}
      description={"GES enjeksiyonunun bağlantı noktasında yarattığı gerilim yükselmesini hat direnci/reaktansı ve reaktif güç davranışıyla hesaplar."}
      formula={"ΔU = (P·R + Q·X)/U;  ΔU% = ΔU/U·100"}
      engineeringNote={"Endüktif davranışta (reaktif güç çekme) Q negatif alınır ve yükselmeyi azaltır. İzin verilen yükselme şebeke işletmecisinin bağlantı kriterlerinden alınmalıdır (genelde %2–3 mertebesinde). Dağıtım yönetmeliği değerlerini teyit edin."}
      fields={[
        { key: "gesGucu_kW", label: "GES Gücü (kW)", type: "number", step: 5, min: 0.1 },
        { key: "gucFaktoru", label: "Güç Faktörü cosφ", type: "number", step: 0.01, min: 0.1 },
        {
          key: "reaktifDavranis",
          label: "Reaktif Güç Davranışı",
          type: "select",
          options: [
            { value: "birim", label: "Birim güç faktörü (Q = 0)" },
            { value: "endiktif", label: "Endüktif (şebekeden Q çeker)" },
          ],
        },
        { key: "hatDirenci_ohm", label: "Hat Direnci R (Ω)", type: "number", step: 0.01, min: 0 },
        { key: "hatReaktansi_ohm", label: "Hat Reaktansı X (Ω)", type: "number", step: 0.01, min: 0 },
        { key: "sebekeGerilimi_V", label: "Şebeke Hat Gerilimi (V)", type: "number", step: 10, min: 1 },
        { key: "izinVerilenYukselme_pct", label: "İzin Verilen Yükselme (%)", type: "number", step: 0.5, min: 0.1 },
      ]}
      defaults={{ gesGucu_kW: 50, gucFaktoru: 1, reaktifDavranis: "birim", hatDirenci_ohm: 0.1, hatReaktansi_ohm: 0.05, sebekeGerilimi_V: 400, izinVerilenYukselme_pct: 3 }}
      mainUnit={"%"}
      mainValueKey={"gerilimYukselmesi_pct"}
      mainDecimals={2}
      intermediateLabels={{
        "P_W": "Enjekte P (W)",
        "Q_VAr": "Q (VAr)",
        "delta_U_V": "ΔU (V)",
        "izin_pct": "İzin verilen (%)",
      }}
    />
  );
}
