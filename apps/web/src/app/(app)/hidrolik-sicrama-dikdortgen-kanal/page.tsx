"use client";

import { hidrolikSicramaDikdortgenKanal } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function HidrolikSicramaDikdortgenKanalPage() {
  return (
    <CalcPage
      module={hidrolikSicramaDikdortgenKanal}
      standardsLabel={"Bélanger denklemi (Chow)"}
      description={"Süperkritik akışın alt kritik akışa geçtiği dikdörtgen kanalda sıçrama sonrası derinliği, enerji kaybını ve sıçrama boyunu hesaplar."}
      formula={"Fr₁ = v₁/√(g·y₁);  y₂ = (y₁/2)(√(1+8Fr₁²) − 1);  ΔE = (y₂−y₁)³/(4y₁y₂);  Lj ≈ 6,9(y₂−y₁)"}
      engineeringNote={"Yatay, prizmatik, dikdörtgen kanal ve hidrostatik basınç dağılımı varsayılır; sürtünme sıçrama bölgesinde ihmal edilir. Fr₁ ≤ 1 ise sıçrama oluşmaz. Sıçrama boyu ampirik (Chow) bir değerdir, enerji sönümleme havuzu tasarımında model/USBR eğrileriyle teyit edin."}
      fields={[
        { key: "debi_m3_s", label: "Debi Q (m³/s)", type: "number", step: 0.5, min: 0.001 },
        { key: "kanalGenisligi_m", label: "Kanal Genişliği b (m)", type: "number", step: 0.5, min: 0.1 },
        { key: "sicrama_oncesi_derinlik_m", label: "Sıçrama Öncesi Derinlik y₁ (m)", type: "number", step: 0.1, min: 0.01 },
      ]}
      defaults={{ debi_m3_s: 8, kanalGenisligi_m: 2, sicrama_oncesi_derinlik_m: 0.5 }}
      mainUnit={"m"}
      mainValueKey={"sicrama_sonrasi_derinlik_m"}
      mainDecimals={3}
      intermediateLabels={{
        birim_debi_m2_s: "Birim debi q (m²/s)",
        hiz_oncesi_m_s: "Sıçrama öncesi hız (m/s)",
        Fr1: "Froude Fr₁",
        kritik_derinlik_m: "Kritik derinlik yc (m)",
        hiz_sonrasi_m_s: "Sıçrama sonrası hız (m/s)",
        Fr2: "Froude Fr₂",
        enerji_kaybi_m: "Enerji kaybı ΔE (m)",
        enerji_kaybi_orani: "Enerji kaybı oranı",
        sicrama_boyu_m: "Sıçrama boyu Lj (m)",
        sicrama_turu: "Sıçrama türü",
      }}
    />
  );
}
