"use client";

import { paratonerIndirmeIletkeniSayisi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function ParatonerIndirmeIletkeniSayisiPage() {
  return (
    <CalcPage
      module={paratonerIndirmeIletkeniSayisi}
      standardsLabel={"TS EN 62305-3 Tablo 4"}
      description={"Yapı çevresi ve LPS sınıfından indirme iletkeni sayısını ve gerçekleşen iletken aralığını hesaplar."}
      formula={"n = max(2; ⌈çevre / aralık⌉);  aralık: I 10 m, II 10 m, III 15 m, IV 20 m"}
      engineeringNote={"Tablo aralıkları tipik değerlerdir; yerel baskıdan teyit edin. Ayrıca iletkenler çevreye mümkün olduğunca eşit aralıkla dağıtılmalı, köşelere yakın konumlandırılmalıdır. Ayırma mesafesi ve topraklama ayrıca kontrol edilmelidir."}
      fields={[
        { key: "cevre_m", label: "Yapı Çevresi (m)", type: "number", min: 1 },
        { key: "sinif", label: "LPS Sınıfı", type: "select", options: [{ value: "I", label: "I (10 m)" }, { value: "II", label: "II (10 m)" }, { value: "III", label: "III (15 m)" }, { value: "IV", label: "IV (20 m)" }] },
      ]}
      defaults={{ cevre_m: 120, sinif: "III" }}
      mainUnit={"adet"}
      mainValueKey={"n"}
      mainDecimals={0}
      intermediateLabels={{
        "azami_aralik_m": "Azami aralık (m)",
        "hesaplanan_n": "Hesaplanan sayı",
        "gerceklesen_aralik_m": "Gerçekleşen aralık (m)",
      }}
    />
  );
}
