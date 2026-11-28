"use client";

import { basincliKumFiltresiBoyutlandirma } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BasincliKumFiltresiBoyutlandirmaPage() {
  return (
    <CalcPage
      module={basincliKumFiltresiBoyutlandirma}
      standardsLabel={"Su arıtma pratiği"}
      description={"Debi ve filtre hızından toplam filtre alanını, filtre başına çapı ve bir filtre geri yıkamadayken kalan filtrelerdeki hızı hesaplar."}
      formula={"A = Q/v;  D = √(4A/(π·n));  v(n−1) = Q/((n−1)·Af)"}
      engineeringNote={"Filtre hızı kullanım tipine göre seçilir (havuz/içme suyu yavaş-orta hız, endüstriyel yüksek hız); sınır değerleri üretici ve şartnameden teyit edin. Yatak derinliği, geri yıkama debisi ve yük kaybı bu modülde yoktur."}
      fields={[
        { key: "debi_m3_h", label: "Debi Q (m³/h)", type: "number", step: 5, min: 0.1 },
        { key: "filtreHizi_m_h", label: "Tasarım Filtre Hızı (m/h)", type: "number", step: 1, min: 0.5 },
        { key: "filtreSayisi", label: "Filtre Sayısı", type: "number", step: 1, min: 1 },
        { key: "azamiHiz_m_h", label: "İzin Verilen Azami Hız (m/h)", type: "number", step: 1, min: 1 },
      ]}
      defaults={{ debi_m3_h: 60, filtreHizi_m_h: 20, filtreSayisi: 2, azamiHiz_m_h: 40 }}
      mainUnit={"m"}
      mainValueKey={"filtreCapi_m"}
      mainDecimals={2}
      intermediateLabels={{
        "toplam_alan_m2": "Toplam alan (m²)",
        "filtre_basina_alan_m2": "Filtre başına alan (m²)",
        "bir_filtre_devre_disi_hiz_m_h": "Bir filtre devre dışıyken hız (m/h)",
        "filtre_basina_debi_m3_h": "Filtre başına debi (m³/h)",
      }}
    />
  );
}
