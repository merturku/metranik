"use client";

import { celikKirisPlastikGocmeYuku } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function CelikKirisPlastikGocmeYukuPage() {
  return (
    <CalcPage
      module={celikKirisPlastikGocmeYuku}
      standardsLabel={"Plastik analiz (TS EN 1993-1-1 §5.6)"}
      description={"Plastik mafsal mekanizma yöntemiyle düzgün yayılı yük altındaki tek açıklıklı çelik kirişin göçme yükünü hesaplar."}
      formula={"Mp = Wpl·fy/γM0;  wu = k·Mp/L²  (k = 8 / 11,657 / 16)"}
      engineeringNote={"Kesit sınıf 1 ve yeterli yanal destek şarttır. Göçme yükü, hizmet yükü değil nihai yüktür; yük katsayısıyla karşılaştırılır. Sehim ve yerel burkulma ayrıca kontrol edilmelidir."}
      fields={[
        { key: "wpl_cm3", label: "Plastik Mukavemet Momenti Wpl (cm³)", type: "number", step: 10, min: 1 },
        { key: "fy_MPa", label: "Akma Dayanımı fy (MPa)", type: "number", step: 5, min: 1 },
        { key: "gammaM0", label: "Kısmi Katsayı γM0", type: "number", step: 0.05, min: 1 },
        { key: "aciklik_m", label: "Açıklık L (m)", type: "number", step: 0.5, min: 0.1 },
        { key: "mesnetTipi", label: "Mesnet Tipi", type: "select", options: [{ value: "basit", label: "Basit mesnetli (k = 8)" }, { value: "ankastre_basit", label: "Bir ucu ankastre (k ≈ 11,66)" }, { value: "ankastre_ankastre", label: "İki ucu ankastre (k = 16)" }] },
      ]}
      defaults={{ wpl_cm3: 628, fy_MPa: 355, gammaM0: 1, aciklik_m: 6, mesnetTipi: "basit" }}
      mainUnit={"kN/m"}
      mainValueKey={"gocmeYuku_kNm"}
      mainDecimals={1}
      intermediateLabels={{
        "Mp_kNm": "Plastik moment Mp (kNm)",
        "k_katsayisi": "k katsayısı",
        "toplamGocmeYuku_kN": "Toplam göçme yükü (kN)",
      }}
    />
  );
}
