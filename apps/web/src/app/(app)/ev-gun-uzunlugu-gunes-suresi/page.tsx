"use client";

import { evGunUzunluguGunesSuresi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvGunUzunluguGunesSuresiPage() {
  return (
    <CalcPage
      module={evGunUzunluguGunesSuresi}
      standardsLabel={"Güneş geometrisi (Duffie & Beckman)"}
      description={"Enlem ve yılın gününe göre gün uzunluğunu ve yerel güneş saatiyle doğuş/batış zamanlarını hesaplar."}
      formula={"cos ωs = −tanφ·tanδ;  N = 2ωs/15;  δ = 23,45°·sin(360(284+n)/365)"}
      engineeringNote={"Saatler yerel GÜNEŞ saatidir (öğle = 12:00); saat dilimi ve zaman denklemi düzeltmesi yapılmamıştır. Atmosferik kırılma ve ufuk engelleri ihmal edilmiştir. Kutup bölgelerinde 0 veya 24 saat çıkar."}
      fields={[
        { key: "enlem_derece", label: "Enlem (°, kuzey +)", type: "number", step: 1, min: -90 },
        { key: "yilinGunu", label: "Yılın Günü (1–366)", type: "number", step: 1, min: 1 },
      ]}
      defaults={{ enlem_derece: 41, yilinGunu: 172 }}
      mainUnit={"saat"}
      mainValueKey={"gunUzunlugu_saat"}
      mainDecimals={2}
      intermediateLabels={{
        "deklinasyon_derece": "Deklinasyon δ (°)",
        "saat_acisi_ws_derece": "Gün doğuş saat açısı ωs (°)",
        "gun_dogumu_yerel_gunes_saati": "Gün doğumu (güneş saati)",
        "gun_batimi_yerel_gunes_saati": "Gün batımı (güneş saati)",
        "durum": "Durum",
      }}
    />
  );
}
