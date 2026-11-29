"use client";

import { aydinlatmaYillikEnerjiLeni } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function AydinlatmaYillikEnerjiLeniPage() {
  return (
    <CalcPage
      module={aydinlatmaYillikEnerjiLeni}
      standardsLabel={"EN 15193-1"}
      description={"Kurulu güç, kullanım saatleri ve kontrol faktörlerinden aydınlatmanın yıllık enerjisini ve m² başına LENI değerini hesaplar."}
      formula={"W = Pn·Fc·(tD·FO·FD + tN)/1000 + Ppc·(8760−tD−tN)/1000;  LENI = W/A"}
      engineeringNote={"Acil aydınlatma şarj enerjisi dahil değildir. Fc, FO, FD ve çalışma saatleri bina tipine göre EN 15193-1 tablolarından seçilmelidir; yerel yönetmelik sınırlarını teyit edin."}
      fields={[
        { key: "kurulanGuc_W", label: "Kurulu Aydınlatma Gücü (W)", type: "number", step: 100, min: 1 },
        { key: "sabitAydinlikFaktoru", label: "Sabit Aydınlık Faktörü Fc", type: "number", step: 0.05, min: 0.1 },
        { key: "doluluk_FO", label: "Doluluk Bağımlılık Faktörü FO", type: "number", step: 0.05, min: 0.1 },
        { key: "gunisigi_FD", label: "Gün Işığı Bağımlılık Faktörü FD", type: "number", step: 0.05, min: 0.1 },
        { key: "gunduzSaat_h", label: "Gündüz Kullanım Saati (h/yıl)", type: "number", step: 50, min: 0 },
        { key: "geceSaat_h", label: "Gece Kullanım Saati (h/yıl)", type: "number", step: 50, min: 0 },
        { key: "beklemeGucu_W", label: "Bekleme (Parazitik) Gücü (W)", type: "number", step: 10, min: 0 },
        { key: "alan_m2", label: "Zemin Alanı (m²)", type: "number", step: 10, min: 1 },
      ]}
      defaults={{ kurulanGuc_W: 5000, sabitAydinlikFaktoru: 0.9, doluluk_FO: 0.8, gunisigi_FD: 0.9, gunduzSaat_h: 2000, geceSaat_h: 250, beklemeGucu_W: 100, alan_m2: 500 }}
      mainUnit={"kWh/m²·yıl"}
      mainValueKey={"leni_kWhm2yil"}
      mainDecimals={1}
      intermediateLabels={{
        "aydinlatmaEnerjisi_kWh": "Aydınlatma enerjisi (kWh)",
        "beklemeEnerjisi_kWh": "Bekleme enerjisi (kWh)",
        "toplamEnerji_kWh": "Toplam enerji (kWh)",
      }}
    />
  );
}
