"use client";

import { celikKritikSicaklikYangin } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function CelikKritikSicaklikYanginPage() {
  return (
    <CalcPage
      module={celikKritikSicaklikYangin}
      standardsLabel={"TS EN 1993-1-2 §4.2.4"}
      description={"Yangın durumundaki kullanım derecesi μ0 değerinden çelik elemanın kritik sıcaklığını hesaplar ve eleman sıcaklığıyla karşılaştırır."}
      formula={"μ0 = Efi,d/Rfi,d,0;  θcr = 39,19·ln[1/(0,9674·μ0^3,833) − 1] + 482"}
      engineeringNote={"Düzgün sıcaklık dağılımlı, burkulma/narinlik etkisi olmayan elemanlar için geçerlidir (EN 1993-1-2 §4.2.4). Basınç elemanı veya yanal burulmalı burkulma varsa ayrıntılı kontrol yapılmalıdır. μ0 > 1 ise kritik sıcaklık tanımsızdır."}
      fields={[
        { key: "yangindaTasarimEtkisi_kN", label: "Yangında Tasarım Etkisi Efi,d (kN)", type: "number", step: 10, min: 0.1 },
        { key: "yanginAnindaBaslangicDayanimi_kN", label: "t = 0 Anındaki Dayanım Rfi,d,0 (kN)", type: "number", step: 10, min: 0.1 },
        { key: "elemanSicakligi_C", label: "Eleman Sıcaklığı (°C)", type: "number", step: 10, min: 20 },
      ]}
      defaults={{ yangindaTasarimEtkisi_kN: 500, yanginAnindaBaslangicDayanimi_kN: 1000, elemanSicakligi_C: 500 }}
      mainUnit={"°C"}
      mainValueKey={"kritikSicaklik_C"}
      mainDecimals={0}
      intermediateLabels={{
        "kullanimDerecesi_mu0": "Kullanım derecesi μ0",
        "elemanSicakligiOrani": "Eleman / kritik sıcaklık",
      }}
    />
  );
}
