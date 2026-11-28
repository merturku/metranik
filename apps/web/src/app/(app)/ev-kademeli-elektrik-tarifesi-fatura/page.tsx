"use client";

import { evKademeliElektrikTarifesiFatura } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvKademeliElektrikTarifesiFaturaPage() {
  return (
    <CalcPage
      module={evKademeliElektrikTarifesiFatura}
      standardsLabel={"Tarife hesabı"}
      description={"Limit altı ve üstü farklı birim fiyatlı iki kademeli tarifede aylık faturayı, ortalama ve marjinal birim maliyeti hesaplar."}
      formula={"Fatura = (E₁·p₁ + E₂·p₂ + sabit)·(1 + vergi);  E₁ = min(E, limit),  E₂ = max(0, E − limit)"}
      engineeringNote={"Birim fiyatlar, kademe limiti ve vergi oranı güncel tarife tablosundan girilir; modül sabit fiyat gömmez. Marjinal fiyat, bir sonraki kWh'in vergili maliyetidir ve tasarruf kararlarında ortalama fiyattan daha doğrudur."}
      fields={[
        { key: "tuketim_kWh", label: "Aylık Tüketim (kWh)", type: "number", step: 10, min: 0 },
        { key: "kademeLimiti_kWh", label: "Kademe Limiti (kWh)", type: "number", step: 10, min: 0 },
        { key: "birimFiyat1_TL_kWh", label: "Kademe 1 Fiyatı (₺/kWh)", type: "number", step: 0.1, min: 0 },
        { key: "birimFiyat2_TL_kWh", label: "Kademe 2 Fiyatı (₺/kWh)", type: "number", step: 0.1, min: 0 },
        { key: "sabitBedel_TL", label: "Sabit Bedel (₺)", type: "number", step: 1, min: 0 },
        { key: "vergiOrani", label: "Vergi/Fon Oranı (0–1)", type: "number", step: 0.01, min: 0 },
      ]}
      defaults={{ tuketim_kWh: 400, kademeLimiti_kWh: 240, birimFiyat1_TL_kWh: 2, birimFiyat2_TL_kWh: 3, sabitBedel_TL: 0, vergiOrani: 0.2 }}
      mainUnit={"₺"}
      mainValueKey={"toplamFatura_TL"}
      mainDecimals={2}
      intermediateLabels={{
        "kademe1_kWh": "Kademe 1 tüketimi (kWh)",
        "kademe2_kWh": "Kademe 2 tüketimi (kWh)",
        "enerji_bedeli_TL": "Enerji bedeli (₺)",
        "vergi_TL": "Vergi (₺)",
        "ortalama_birim_fiyat_TL_kWh": "Ortalama fiyat (₺/kWh)",
        "marjinal_fiyat_TL_kWh": "Marjinal fiyat (₺/kWh)",
      }}
    />
  );
}
