"use client";

import { paralelKabloSayisiAkimPaylasimi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function ParalelKabloSayisiAkimPaylasimiPage() {
  return (
    <CalcPage
      module={paralelKabloSayisiAkimPaylasimi}
      standardsLabel={"IEC 60364-5-52 §523.7"}
      description={"Tasarım akımı için gereken paralel kablo sayısını ve kablo başına akımı hesaplar."}
      formula={"n = ⌈Ib/(Iz·kgrup)⌉;  Ikablo = Ib/n"}
      engineeringNote={"Paralel kablolar aynı kesit, iletken malzemesi, uzunluk ve döşeme şeklinde olmalıdır; aksi halde akım eşit paylaşılmaz. Gruplama katsayısı paralel kabloların birbirini ısıtmasını da kapsamalıdır (kablo akım taşıma düzeltmesi modülüyle belirleyin). Kısa devre ve gerilim düşümü ayrıca kontrol edilir."}
      fields={[
        { key: "tasarimAkimi_A", label: "Tasarım Akımı Ib (A)", type: "number", step: 10, min: 1 },
        { key: "tekKabloAkimKapasitesi_A", label: "Tek Kablo Akım Kapasitesi Iz (A)", type: "number", step: 10, min: 1 },
        { key: "gruplamaKatsayisi", label: "Gruplama/Düzeltme Katsayısı", type: "number", step: 0.05, min: 0.2 },
      ]}
      defaults={{ tasarimAkimi_A: 900, tekKabloAkimKapasitesi_A: 400, gruplamaKatsayisi: 0.8 }}
      mainUnit={"adet"}
      mainValueKey={"paralelKabloSayisi"}
      mainDecimals={0}
      intermediateLabels={{
        "etkin_kapasite_A": "Etkin kapasite (A)",
        "kablo_basina_akim_A": "Kablo başına akım (A)",
        "yuklenme_orani": "Yüklenme oranı",
        "toplam_kapasite_A": "Toplam kapasite (A)",
      }}
    />
  );
}
