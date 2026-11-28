"use client";

import { evCatiArasiHavalandirmaAlani } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvCatiArasiHavalandirmaAlaniPage() {
  return (
    <CalcPage
      module={evCatiArasiHavalandirmaAlani}
      standardsLabel={"IRC R806.2"}
      description={"Çatı arası taban alanına göre gerekli net havalandırma açıklığını, brüt ızgara alanını ve ızgara adedini hesaplar."}
      formula={"Anet = Atavan/150 (veya /300);  Abrüt = Anet/serbest alan oranı"}
      engineeringNote={"1/150 genel kural; üst ve alt açıklıklar dengeli dağıtılıp buhar kesici varsa 1/300 uygulanabilir (üst bölgede en az %50, en çok %80). Izgara/kafes serbest alan oranı ürün verisinden alınır. Yerel yönetmelik ve çatı tipine göre teyit edin."}
      fields={[
        { key: "catiArasiTabanAlani_m2", label: "Çatı Arası Taban Alanı (m²)", type: "number", step: 5, min: 1 },
        { key: "oranPayda", label: "Oran Paydası (150 veya 300)", type: "number", step: 150, min: 100 },
        { key: "izgaraSerbestAlanOrani", label: "Izgara Serbest Alan Oranı", type: "number", step: 0.05, min: 0.2 },
        { key: "birimIzgaraBrutAlani_m2", label: "Tek Izgara Brüt Alanı (m²)", type: "number", step: 0.01, min: 0.01 },
      ]}
      defaults={{ catiArasiTabanAlani_m2: 120, oranPayda: 150, izgaraSerbestAlanOrani: 0.5, birimIzgaraBrutAlani_m2: 0.1 }}
      mainUnit={"m²"}
      mainValueKey={"netSerbestAlan_m2"}
      mainDecimals={2}
      intermediateLabels={{
        "brut_aciklik_m2": "Brüt açıklık (m²)",
        "toplam_izgara_adedi": "Izgara adedi",
        "ust_bolge_en_az_m2": "Üst bölge en az (m²)",
        "alt_bolge_en_az_m2": "Alt bölge en az (m²)",
        "net_alan_cm2": "Net alan (cm²)",
      }}
    />
  );
}
