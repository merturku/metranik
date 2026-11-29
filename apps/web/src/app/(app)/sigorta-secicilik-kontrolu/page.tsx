"use client";

import { sigortaSecicilikKontrolu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function SigortaSecicilikKontroluPage() {
  return (
    <CalcPage
      module={sigortaSecicilikKontrolu}
      standardsLabel={"IEC 60269-2"}
      description={"Seri bağlı iki gG sigorta arasında seçiciliği (yalnız arızalı kolun sigortasının açması) akım oranı ve I²t ile kontrol eder."}
      formula={"In,üst/In,alt ≥ oran sınırı;  I²t,ön-ark(üst) > I²t,toplam(alt)"}
      engineeringNote={"Oran sınırı yaygın pratikte 1,6'dır ama kesin seçicilik üretici seçicilik tablosundan doğrulanmalıdır. I²t değerleri üretici eğrilerinden, beklenen arıza akımında okunmalıdır. Kesici–sigorta kombinasyonları için bu modül geçerli değildir."}
      fields={[
        { key: "inUst_A", label: "Üst (Kaynak Tarafı) Sigorta In (A)", type: "number", step: 1, min: 1 },
        { key: "inAlt_A", label: "Alt (Yük Tarafı) Sigorta In (A)", type: "number", step: 1, min: 1 },
        { key: "oranSiniri", label: "Gerekli Akım Oranı (genelde 1,6)", type: "number", step: 0.1, min: 1 },
        { key: "ustOnArkI2t_A2s", label: "Üst Sigorta Ön-Ark I²t (A²s)", type: "number", step: 100, min: 1 },
        { key: "altToplamI2t_A2s", label: "Alt Sigorta Toplam I²t (A²s)", type: "number", step: 100, min: 1 },
      ]}
      defaults={{ inUst_A: 63, inAlt_A: 25, oranSiniri: 1.6, ustOnArkI2t_A2s: 30000, altToplamI2t_A2s: 5000 }}
      mainUnit={"×"}
      mainValueKey={"akimOrani"}
      mainDecimals={2}
      intermediateLabels={{
        "oranSiniri": "Gerekli akım oranı",
        "I2tOrani": "I²t oranı (üst ön-ark / alt toplam)",
        "oranKosulu": "Akım oranı koşulu",
        "I2tKosulu": "I²t koşulu",
      }}
    />
  );
}
