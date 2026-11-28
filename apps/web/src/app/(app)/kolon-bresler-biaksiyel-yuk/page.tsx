"use client";

import { kolonBreslerBiaksiyelYuk } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KolonBreslerBiaksiyelYukPage() {
  return (
    <CalcPage
      module={kolonBreslerBiaksiyelYuk}
      standardsLabel={"Bresler karşılıklı yük yöntemi"}
      description={"Her iki asal eksendeki eksenel kapasitelerden Bresler yöntemiyle çift eksenli eğilme altındaki kolon eksenel kapasitesini ve kullanım oranını hesaplar."}
      formula={"1/Pn = 1/Pnx + 1/Pny − 1/P0;  Pu ≤ φ·Pn"}
      engineeringNote={"Pnx ve Pny, her eksendeki eksantrisitede (ex veya ey) tek eksenli hesaplanan kapasitelerdir; P0 eksantrisitesiz kapasitedir. Yöntem Pn ≥ 0,1·P0 için geçerlidir; kesit eğilme ağırlıklıysa etkileşim yüzeyi/yazılım kullanın. Narinlik etkileri (ikinci mertebe) ayrıca hesaba katılmalıdır."}
      fields={[
        { key: "Pnx_kN", label: "Pnx (kN)", type: "number", step: 50, min: 1 },
        { key: "Pny_kN", label: "Pny (kN)", type: "number", step: 50, min: 1 },
        { key: "P0_kN", label: "P0 (kN)", type: "number", step: 50, min: 1 },
        { key: "Pu_kN", label: "Tasarım Yükü Pu (kN)", type: "number", step: 50, min: 0 },
        { key: "phi", label: "Dayanım Azaltma φ", type: "number", step: 0.05, min: 0.5 },
      ]}
      defaults={{ Pnx_kN: 2000, Pny_kN: 1500, P0_kN: 4000, Pu_kN: 700, phi: 0.65 }}
      mainUnit={"kN"}
      mainValueKey={"Pn_kN"}
      mainDecimals={0}
      intermediateLabels={{
        "tasarim_kapasitesi_kN": "Tasarım kapasitesi φPn (kN)",
        "kullanim_orani": "Kullanım oranı",
        "Pn_P0_orani": "Pn/P0",
        "yontem_gecerli": "Yöntem geçerli mi",
        "not": "Not",
      }}
    />
  );
}
