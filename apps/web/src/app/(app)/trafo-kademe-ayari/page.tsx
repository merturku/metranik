"use client";

import { trafoKademeAyari } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function TrafoKademeAyariPage() {
  return (
    <CalcPage
      module={trafoKademeAyari}
      standardsLabel={"IEC 60076-1"}
      description={"Ölçülen primer gerilimde hedef sekonder gerilime en yakın kademe değiştirici konumunu ve oluşan sekonder gerilimi hesaplar."}
      formula={"Usec = Usec,n·Uprim / (Uprim,n·(1 + k·adım/100));  hedefe en yakın k seçilir"}
      engineeringNote={"Kademe konumu ve yön konvansiyonu üretici etiketine göre kontrol edilmelidir; kademe yalnız enerjisiz (boşta) değiştirilen trafolarda manuel yapılır. Yük altındaki gerilim düşümü ayrıca hesaplanmalıdır."}
      fields={[
        { key: "Uprim_V", label: "Ölçülen Primer Gerilim (V)", type: "number", step: 100, min: 1 },
        { key: "UprimAnma_V", label: "Primer Anma Gerilimi (V)", type: "number", step: 100, min: 1 },
        { key: "UsecAnma_V", label: "Sekonder Anma Gerilimi (V)", type: "number", step: 10, min: 1 },
        { key: "kademeAdimi_pct", label: "Kademe Adımı (%)", type: "number", step: 0.5, min: 0.1 },
        { key: "kmaks", label: "Kademe Sayısı (±)", type: "number", step: 1, min: 1 },
        { key: "hedefSec_V", label: "Hedef Sekonder Gerilim (V)", type: "number", step: 1, min: 1 },
        { key: "tolerans_pct", label: "Kabul Toleransı (%)", type: "number", step: 0.5, min: 0.1 },
      ]}
      defaults={{ Uprim_V: 20800, UprimAnma_V: 20000, UsecAnma_V: 400, kademeAdimi_pct: 2.5, kmaks: 2, hedefSec_V: 400, tolerans_pct: 2 }}
      mainUnit={""}
      mainValueKey={"kademe"}
      mainDecimals={0}
      intermediateLabels={{
        "Usec_kademe0_V": "Kademe 0'da sekonder (V)",
        "Usec_secilen_V": "Seçilen kademede sekonder (V)",
        "sapma_pct": "Hedeften sapma (%)",
      }}
    />
  );
}
