"use client";

import { kondansatorKabloSalterAkimi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KondansatorKabloSalterAkimiPage() {
  return (
    <CalcPage
      module={kondansatorKabloSalterAkimi}
      standardsLabel={"IEC 60831-1 / IEC 60364-5-55"}
      description={"Kondansatör kolu için anma akımını ve harmonik/gerilim aşırı akımı payıyla kablo ve şalter tasarım akımını hesaplar."}
      formula={"In = Qc/(√3·U);  Itasarım = k·In,  k = 1,3·1,1 = 1,43"}
      engineeringNote={"1,3 katı sürekli aşırı akım (harmonik), 1,1 katı gerilim toleransıdır; kapasitans toleransı (+%10) da eklenecekse çarpanı 1,57 alın. Şalter/sigorta anma akımı bu değerden küçük olmamalıdır; kablo akım kapasitesi de bu değeri düzeltme katsayılarıyla sağlamalıdır."}
      fields={[
        { key: "guc_kvar", label: "Kondansatör Gücü Qc (kvar)", type: "number", step: 5, min: 0.1 },
        { key: "hatGerilimi_V", label: "Hat Gerilimi U (V)", type: "number", step: 10, min: 50 },
        { key: "asiriAkimCarpani", label: "Aşırı Akım Çarpanı k", type: "number", step: 0.01, min: 1 },
      ]}
      defaults={{ guc_kvar: 50, hatGerilimi_V: 400, asiriAkimCarpani: 1.43 }}
      mainUnit={"A"}
      mainValueKey={"tasarimAkimi_A"}
      mainDecimals={1}
      intermediateLabels={{
        "anma_akimi_A": "Anma akımı (A)",
        "asiri_akim_carpani": "Aşırı akım çarpanı",
        "sigorta_kesici_en_az_A": "Şalter/sigorta en az (A)",
        "kablo_akim_kapasitesi_en_az_A": "Kablo kapasitesi en az (A)",
      }}
    />
  );
}
