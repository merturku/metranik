"use client";

import { gerilimDusumundenAzamiKabloBoyu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function GerilimDusumundenAzamiKabloBoyuPage() {
  return (
    <CalcPage
      module={gerilimDusumundenAzamiKabloBoyu}
      standardsLabel={"IEC 60364-5-52 Ek G"}
      description={"İzin verilen gerilim düşümü yüzdesine göre belirli yükte ulaşılabilecek en uzun kablo boyunu hesaplar."}
      formula={"ΔU = k·I·L·(R'cosφ + X'sinφ);  Lmaks = (ΔU%/100·U)/(k·I·(R'cosφ + X'sinφ)),  k = √3 (3 faz) veya 2 (1 faz)"}
      engineeringNote={"R' ve X' üretici kataloğundan çalışma sıcaklığındaki değerlerle girilir. Faz sayısı 3 ise U hat gerilimi, 1 ise faz-nötr gerilimidir. İzin verilen düşüm (genelde %3 aydınlatma, %5 diğer) yerel yönetmelikten teyit edin. Kısa devre koruması ve kablo akım kapasitesi ayrıca kontrol edilir."}
      fields={[
        { key: "fazSayisi", label: "Faz Sayısı (1 veya 3)", type: "number", step: 2, min: 1 },
        { key: "anmaGerilimi_V", label: "Anma Gerilimi U (V)", type: "number", step: 10, min: 1 },
        { key: "yukAkimi_A", label: "Yük Akımı I (A)", type: "number", step: 5, min: 0.1 },
        { key: "direnc_ohm_km", label: "Direnç R' (Ω/km)", type: "number", step: 0.05, min: 0 },
        { key: "reaktans_ohm_km", label: "Reaktans X' (Ω/km)", type: "number", step: 0.01, min: 0 },
        { key: "gucFaktoru", label: "Güç Faktörü cosφ", type: "number", step: 0.05, min: 0.1 },
        { key: "izinVerilenDusum_yuzde", label: "İzin Verilen Düşüm (%)", type: "number", step: 0.5, min: 0.5 },
      ]}
      defaults={{ fazSayisi: 3, anmaGerilimi_V: 400, yukAkimi_A: 100, direnc_ohm_km: 0.4, reaktans_ohm_km: 0.08, gucFaktoru: 0.9, izinVerilenDusum_yuzde: 3 }}
      mainUnit={"m"}
      mainValueKey={"azamiKabloBoyu_m"}
      mainDecimals={0}
      intermediateLabels={{
        "izin_verilen_dusum_V": "İzin verilen düşüm (V)",
        "etkin_empedans_ohm_km": "Etkin empedans (Ω/km)",
        "birim_boy_dusumu_V_km": "Birim boy düşümü (V/km)",
        "k_carpani": "k çarpanı",
      }}
    />
  );
}
