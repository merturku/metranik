"use client";

import { betonKarotDayanimDegerlendirmesi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BetonKarotDayanimDegerlendirmesiPage() {
  return (
    <CalcPage
      module={betonKarotDayanimDegerlendirmesi}
      standardsLabel={"TS EN 13791"}
      description={"Karot basınç dayanımı sonuçlarından karakteristik yerinde dayanımı bulur ve tasarım fck'nın %85'i ile karşılaştırır."}
      formula={"fck,is = min(fm − k ; fmin + 4);  koşul: fck,is ≥ 0,85·fck"}
      engineeringNote={"k katsayısı numune sayısına göre alınır (n ≥ 15: 1,48·s, s ≥ 2 MPa; 10–14: 5; 7–9: 6; 3–6: 7). Değerler EN 13791 sürümleri arasında değişebilir; güncel baskıdan teyit edin. Karot dayanımları boy/çap ve nem düzeltmesinden sonra girilmelidir."}
      fields={[
        { key: "numuneSayisi", label: "Karot Sayısı n", type: "number", step: 1, min: 3 },
        { key: "ortalamaDayanim_MPa", label: "Ortalama Dayanım (MPa)", type: "number", step: 1, min: 1 },
        { key: "enKucukDayanim_MPa", label: "En Küçük Dayanım (MPa)", type: "number", step: 1, min: 1 },
        { key: "standartSapma_MPa", label: "Standart Sapma (MPa, n ≥ 15)", type: "number", step: 0.5, min: 0 },
        { key: "tasarimFck_MPa", label: "Tasarım fck (MPa)", type: "number", step: 1, min: 1 },
      ]}
      defaults={{ numuneSayisi: 6, ortalamaDayanim_MPa: 30, enKucukDayanim_MPa: 26, standartSapma_MPa: 3, tasarimFck_MPa: 30 }}
      mainUnit={"MPa"}
      mainValueKey={"fckIs_MPa"}
      mainDecimals={1}
      intermediateLabels={{
        "k_katsayisi": "k katsayısı",
        "ortalama_eksi_k_MPa": "fm − k (MPa)",
        "en_kucuk_arti_4_MPa": "fmin + 4 (MPa)",
        "gerekli_0_85_fck_MPa": "Gerekli 0,85·fck (MPa)",
        "esdeger_kup_fck_MPa": "Eşdeğer fck (MPa)",
      }}
    />
  );
}
