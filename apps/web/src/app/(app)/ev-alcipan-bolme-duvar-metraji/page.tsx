"use client";

import { evAlcipanBolmeDuvarMetraji } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvAlcipanBolmeDuvarMetrajiPage() {
  return (
    <CalcPage
      module={evAlcipanBolmeDuvarMetraji}
      standardsLabel={"Geometrik metraj"}
      description={"Bölme duvar için levha adedi, dikme, yatay profil ve vida miktarını fire payıyla hesaplar."}
      formula={"Levha = A·yüz·kat·(1+fire)/Alevha;  Dikme = ⌈L/aralık⌉ + 1;  Yatay profil = 2L"}
      engineeringNote={"Açıklık çevresi takviye profili, köşe/T birleşimleri ve derz malzemesi dahil değildir. Levha ve profil ölçüleri sistem üreticisine göre girilmelidir."}
      fields={[
        { key: "duvarUzunlugu_m", label: "Duvar Uzunluğu (m)", type: "number", step: 0.5, min: 0.1 },
        { key: "duvarYuksekligi_m", label: "Duvar Yüksekliği (m)", type: "number", step: 0.1, min: 0.1 },
        { key: "aciklikAlani_m2", label: "Kapı/Pencere Açıklık Alanı (m²)", type: "number", step: 0.5, min: 0 },
        { key: "yuzSayisi", label: "Kaplama Yüzü", type: "select", options: [{ value: "1", label: "Tek yüz" }, { value: "2", label: "Çift yüz" }] },
        { key: "katSayisi", label: "Yüz Başına Kat Sayısı", type: "number", step: 1, min: 1 },
        { key: "levhaEn_m", label: "Levha Eni (m)", type: "number", step: 0.1, min: 0.1 },
        { key: "levhaBoy_m", label: "Levha Boyu (m)", type: "number", step: 0.1, min: 0.1 },
        { key: "dikmeAraligi_m", label: "Dikme Aralığı (m)", type: "number", step: 0.05, min: 0.1 },
        { key: "profilBoyu_m", label: "Profil Boyu (m)", type: "number", step: 0.5, min: 0.5 },
        { key: "vidaAdetM2", label: "Vida (adet/m² yüzey)", type: "number", step: 1, min: 0 },
        { key: "firePayi_pct", label: "Fire Payı (%)", type: "number", step: 1, min: 0 },
      ]}
      defaults={{ duvarUzunlugu_m: 5, duvarYuksekligi_m: 2.6, aciklikAlani_m2: 0, yuzSayisi: "2", katSayisi: 2, levhaEn_m: 1.2, levhaBoy_m: 2.4, dikmeAraligi_m: 0.6, profilBoyu_m: 3, vidaAdetM2: 20, firePayi_pct: 10 }}
      mainUnit={"adet"}
      mainValueKey={"levhaAdedi"}
      mainDecimals={0}
      intermediateLabels={{
        "netDuvarAlani_m2": "Net duvar alanı (m²)",
        "levhaYuzeyAlani_m2": "Levha yüzey alanı (m²)",
        "dikmeAdedi": "Dikme adedi",
        "yatayProfilUzunlugu_m": "Yatay profil (m)",
        "yatayProfilAdedi": "Yatay profil adedi",
        "vidaAdedi": "Vida adedi",
      }}
    />
  );
}
