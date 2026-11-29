"use client";

import { kiristeDonatiNetAralikKontrolu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KiristeDonatiNetAralikKontroluPage() {
  return (
    <CalcPage
      module={kiristeDonatiNetAralikKontrolu}
      standardsLabel={"TS EN 1992-1-1 §8.2"}
      description={"Kiriş genişliğinde tek sıra boyuna donatının net aralığını asgari değerle karşılaştırır; gereken genişlik ve sığabilecek adedi verir."}
      formula={"s_net = (b − 2(c+φw) − n·φ)/(n−1);  s_min = max(φ; dg+5; 20 mm)"}
      engineeringNote={"Beton vibratörünün geçebilmesi ve kenetlenme için asgari net aralık şarttır. k1 = 1 ve k2 = 5 mm önerilen değerlerdir; ulusal ek ve TS 500 §9 sınırlarıyla teyit edin. Donatı sığmıyorsa iki sıra veya daha küçük çap seçilir."}
      fields={[
        { key: "b_mm", label: "Kiriş Genişliği b (mm)", type: "number", step: 10, min: 1 },
        { key: "pasPayi_mm", label: "Pas Payı c (mm)", type: "number", step: 5, min: 1 },
        { key: "etriyeCapi_mm", label: "Etriye Çapı φw (mm)", type: "number", step: 2, min: 1 },
        { key: "donatiCapi_mm", label: "Boyuna Donatı Çapı φ (mm)", type: "number", step: 2, min: 1 },
        { key: "adet", label: "Alt Sıradaki Donatı Adedi n", type: "number", step: 1, min: 2 },
        { key: "agregaDmax_mm", label: "Agrega Maksimum Tane Boyutu dg (mm)", type: "number", step: 2, min: 1 },
      ]}
      defaults={{ b_mm: 300, pasPayi_mm: 30, etriyeCapi_mm: 8, donatiCapi_mm: 20, adet: 4, agregaDmax_mm: 20 }}
      mainUnit={"mm"}
      mainValueKey={"netAralik_mm"}
      mainDecimals={1}
      intermediateLabels={{
        "minNetAralik_mm": "Asgari net aralık (mm)",
        "gerekliKirisGenisligi_mm": "Gereken kiriş genişliği (mm)",
        "tekSiraMaksAdet": "Tek sıraya sığan azami adet",
      }}
    />
  );
}
