"use client";

import { dogalgazBacaGaziCiyNoktasi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function DogalgazBacaGaziCiyNoktasiPage() {
  return (
    <CalcPage
      module={dogalgazBacaGaziCiyNoktasi}
      standardsLabel={"Stokiyometrik yanma; Magnus"}
      description={"Doğalgaz baca gazındaki su buharının çiy noktasını fazla hava katsayısından hesaplar ve kazan dönüş suyuyla yoğuşma olup olmadığını kontrol eder."}
      formula={"yaş gaz = 1 + 9,524·λ;  pw = (2/yaş gaz)·P;  Td = b·γ/(a − γ), γ = ln(pw/6,112)"}
      engineeringNote={"Yoğuşmalı verim için dönüş suyu sıcaklığı çiy noktasının (λ=1'de yaklaşık 59 °C) altında olmalıdır. Fazla hava arttıkça çiy noktası düşer. Magnus bağıntısı 0–60 °C aralığında doğrudur; yakıttaki nem ve hava neminin etkisi ihmal edilmiştir."}
      fields={[
        { key: "fazlaHavaKatsayisi", label: "Fazla Hava Katsayısı λ", type: "number", step: 0.05, min: 1 },
        { key: "atmosferBasinci_kPa", label: "Atmosfer Basıncı (kPa)", type: "number", step: 1, min: 50 },
        { key: "kazanDonusSuyuSicakligi_C", label: "Kazan Dönüş Suyu Sıcaklığı (°C)", type: "number", step: 5, min: 0 },
      ]}
      defaults={{ fazlaHavaKatsayisi: 1.2, atmosferBasinci_kPa: 101.325, kazanDonusSuyuSicakligi_C: 40 }}
      mainUnit={"°C"}
      mainValueKey={"ciyNoktasi_C"}
      mainDecimals={1}
      intermediateLabels={{
        "yas_baca_gazi_Nm3": "Yaş baca gazı (Nm³/Nm³)",
        "su_buhari_mol_orani": "Su buharı mol oranı",
        "su_buhari_kismi_basinci_kPa": "Su buharı kısmi basıncı (kPa)",
        "donus_suyu_C": "Dönüş suyu (°C)",
      }}
    />
  );
}
