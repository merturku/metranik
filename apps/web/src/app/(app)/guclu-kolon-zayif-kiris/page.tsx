"use client";

import { gucluKolonZayifKiris } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function GucluKolonZayifKirisPage() {
  return (
    <CalcPage
      module={gucluKolonZayifKiris}
      standardsLabel={"TBDY 2018 §7.3.4.1"}
      description={"Kolon–kiriş düğüm noktasında kolon moment kapasiteleri toplamının kiriş moment kapasiteleri toplamının β katından büyük olup olmadığını kontrol eder."}
      formula={"ΣMr,kolon ≥ β·ΣMr,kiriş  (β = 1,2)"}
      engineeringNote={"Madde numarası ve β katsayısı yönetmeliğin güncel sürümünden teyit edilmelidir. Moment kapasiteleri düğüm yüzünde, eksenel yük etkisi dahil alınmalıdır; her iki deprem yönü ve her iki işaret için kontrol edilir."}
      fields={[
        { key: "MraKolonUst_kNm", label: "Üst Kolon Moment Kapasitesi (kNm)", type: "number", step: 10, min: 0 },
        { key: "MraKolonAlt_kNm", label: "Alt Kolon Moment Kapasitesi (kNm)", type: "number", step: 10, min: 0 },
        { key: "MriKiris1_kNm", label: "Kiriş 1 Moment Kapasitesi (kNm)", type: "number", step: 10, min: 1 },
        { key: "MriKiris2_kNm", label: "Kiriş 2 Moment Kapasitesi (kNm)", type: "number", step: 10, min: 0 },
        { key: "beta", label: "Katsayı β", type: "number", step: 0.05, min: 0.1 },
      ]}
      defaults={{ MraKolonUst_kNm: 300, MraKolonAlt_kNm: 280, MriKiris1_kNm: 200, MriKiris2_kNm: 150, beta: 1.2 }}
      mainUnit={""}
      mainValueKey={"oran"}
      mainDecimals={2}
      intermediateLabels={{
        "toplamKolon_kNm": "ΣMr,kolon (kNm)",
        "toplamKiris_kNm": "ΣMr,kiriş (kNm)",
        "gerekliKolon_kNm": "Gerekli kolon toplamı (kNm)",
        "gerekliOran": "Gerekli oran β",
      }}
    />
  );
}
