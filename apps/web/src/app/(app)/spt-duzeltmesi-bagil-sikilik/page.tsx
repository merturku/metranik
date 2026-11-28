"use client";

import { sptDuzeltmesiBagilSikilik } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function SptDuzeltmesiBagilSikilikPage() {
  return (
    <CalcPage
      module={sptDuzeltmesiBagilSikilik}
      standardsLabel={"Skempton (1986); Liao & Whitman (1986)"}
      description={"Ölçülen SPT darbe sayısını enerji, sondaj çapı, numune alıcı ve çubuk boyu düzeltmeleriyle N60'a, efektif gerilmeyle (N1)60'a çevirir; kumda bağıl sıkılığı verir."}
      formula={"N60 = N·(ER/60)·CB·CS·CR;  CN = min(1,7; √(Pa/σ'v));  (N1)60 = CN·N60;  Dr ≈ 100·√((N1)60/60)"}
      engineeringNote={"Düzeltme katsayıları (CB, CS, CR, ER) sondaj ekipmanına göre Youd vd. (2001) Tablo 1'den alınır. Bağıl sıkılık bağıntısı temiz, normal konsolide kum içindir; siltli/killi zeminde ve aşırı konsolide zeminde kullanmayın. Sıvılaşma modülünün (N1)60cs girdisini üretir (ince dane düzeltmesi ayrıca gerekir)."}
      fields={[
        { key: "N_olculen", label: "Ölçülen SPT-N", type: "number", step: 1, min: 0 },
        { key: "enerjiOrani_yuzde", label: "Enerji Oranı ER (%)", type: "number", step: 5, min: 30 },
        { key: "CB", label: "Sondaj Çapı Düzeltmesi CB", type: "number", step: 0.05, min: 0.1 },
        { key: "CS", label: "Numune Alıcı Düzeltmesi CS", type: "number", step: 0.05, min: 0.1 },
        { key: "CR", label: "Çubuk Boyu Düzeltmesi CR", type: "number", step: 0.05, min: 0.1 },
        { key: "efektifDusey_kPa", label: "Efektif Düşey Gerilme σ'v (kPa)", type: "number", step: 5, min: 1 },
      ]}
      defaults={{ N_olculen: 20, enerjiOrani_yuzde: 60, CB: 1.05, CS: 1, CR: 0.85, efektifDusey_kPa: 100 }}
      mainUnit={""}
      mainValueKey={"N1_60"}
      mainDecimals={1}
      intermediateLabels={{
        "N60": "N60",
        "CN": "Gerilme düzeltmesi CN",
        "bagil_sikilik_Dr_yuzde": "Bağıl sıkılık Dr (%)",
        "sikilik_sinifi": "Sıkılık sınıfı",
      }}
    />
  );
}
