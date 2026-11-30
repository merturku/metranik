"use client";

import { kapasiteTasarimiKesmeKuvveti } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KapasiteTasarimiKesmeKuvvetiPage() {
  return (
    <CalcPage
      module={kapasiteTasarimiKesmeKuvveti}
      standardsLabel={"TBDY 2018 §7.4.5"}
      description={"Kiriş uç moment kapasiteleri ve düşey yük kesmesinden kapasite tasarımı esaslı enine donatı kesme kuvvetini (Ve) hesaplar."}
      formula={"Ve = Vdy ± β·(Mri + Mrj)/ln"}
      engineeringNote={"β (dayanım fazlalığı/pekleşme katsayısı) ve madde numarası yönetmeliğin güncel sürümünden teyit edilmelidir. Hesaplanan Ve, etriye hesabında (kesme kuvveti kapasitesi ve etriye aralığı modülleri) kullanılır; işaret değiştirirse iki yön de kontrol edilmelidir."}
      fields={[
        { key: "Mri_kNm", label: "Sol Uç Moment Kapasitesi Mri (kNm)", type: "number", step: 5, min: 0 },
        { key: "Mrj_kNm", label: "Sağ Uç Moment Kapasitesi Mrj (kNm)", type: "number", step: 5, min: 0 },
        { key: "ln_m", label: "Kiriş Net Açıklığı ln (m)", type: "number", step: 0.1, min: 0.1 },
        { key: "Vdy_kN", label: "Düşey Yüklerden Kesme Vdy (kN)", type: "number", step: 1, min: 0 },
        { key: "beta", label: "Büyütme Katsayısı β", type: "number", step: 0.05, min: 0.1 },
      ]}
      defaults={{ Mri_kNm: 150, Mrj_kNm: 150, ln_m: 5, Vdy_kN: 60, beta: 1.4 }}
      mainUnit={"kN"}
      mainValueKey={"Ve_kN"}
      mainDecimals={1}
      intermediateLabels={{
        "momentKaynakliKesme_kN": "Moment kaynaklı kesme (kN)",
        "Ve_bir_yon_kN": "Ve bir yönde (kN)",
        "Ve_ters_yon_kN": "Ve ters yönde (kN)",
        "isaretDegisimi": "İşaret değişimi",
      }}
    />
  );
}
