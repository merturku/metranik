"use client";

import { celikKolonEksenelEgilmeEtkilesimi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function CelikKolonEksenelEgilmeEtkilesimiPage() {
  return (
    <CalcPage
      module={celikKolonEksenelEgilmeEtkilesimi}
      standardsLabel={"TS EN 1993-1-1 §6.3.3 (tutucu)"}
      description={"Basınç ve iki eksenli eğilme altındaki çelik kolonun tutucu doğrusal etkileşim oranını hesaplar."}
      formula={"NEd/NRd + My,Ed/My,Rd + Mz,Ed/Mz,Rd ≤ 1"}
      engineeringNote={"Ek A/B etkileşim katsayıları (kij) kullanılmadığı için sonuç güvenli taraftadır. NRd burkulma dayanımı (zayıf eksen dahil), MRd yanal burulmalı burkulmayı içeren eğilme dayanımı olmalıdır; kesit sınıfı 1-2 varsayılır."}
      fields={[
        { key: "nEd_kN", label: "Eksenel Basınç NEd (kN)", type: "number", step: 10, min: 0 },
        { key: "nRd_kN", label: "Burkulma Dayanımı NRd (kN)", type: "number", step: 10, min: 1 },
        { key: "myEd_kNm", label: "Güçlü Eksen Momenti My,Ed (kNm)", type: "number", step: 5, min: 0 },
        { key: "myRd_kNm", label: "Güçlü Eksen Dayanımı My,Rd (kNm)", type: "number", step: 5, min: 1 },
        { key: "mzEd_kNm", label: "Zayıf Eksen Momenti Mz,Ed (kNm)", type: "number", step: 1, min: 0 },
        { key: "mzRd_kNm", label: "Zayıf Eksen Dayanımı Mz,Rd (kNm)", type: "number", step: 1, min: 1 },
      ]}
      defaults={{ nEd_kN: 500, nRd_kN: 1500, myEd_kNm: 100, myRd_kNm: 250, mzEd_kNm: 20, mzRd_kNm: 80 }}
      mainUnit={""}
      mainValueKey={"etkilesimOrani"}
      mainDecimals={3}
      intermediateLabels={{
        "eksenelOran": "NEd/NRd",
        "myOrani": "My oranı",
        "mzOrani": "Mz oranı",
      }}
    />
  );
}
