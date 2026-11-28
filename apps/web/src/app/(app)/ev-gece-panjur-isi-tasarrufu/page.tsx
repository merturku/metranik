"use client";

import { evGecePanjurIsiTasarrufu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvGecePanjurIsiTasarrufuPage() {
  return (
    <CalcPage
      module={evGecePanjurIsiTasarrufu}
      standardsLabel={"TS 825 / TS EN ISO 6946"}
      description={"Gece kapatılan panjur veya kalın perde ile pencere ısı kaybının ne kadar azaldığını ve geri ödemesini hesaplar."}
      formula={"U' = 1/(1/U + ΔR);  Tasarruf = A·(U − U')·DG·h/1000"}
      engineeringNote={"Ek direnç ΔR, panjur/perde ve araya kalan hava tabakasının toplam direncidir (tipik 0,1–0,25 m²K/W; ürün verisinden alın). Derece-gün günlük ortalama ΔT temelli olduğundan gece saatlerine orantılı dağıtılmıştır; gerçek gece ΔT'si biraz daha yüksek olacağından sonuç muhafazakârdır. Güneş kazancı ve infiltrasyon azalması dahil değildir."}
      fields={[
        { key: "pencereAlani_m2", label: "Pencere Alanı (m²)", type: "number", step: 0.5, min: 0.1 },
        { key: "mevcutU_W_m2K", label: "Mevcut U (W/m²K)", type: "number", step: 0.1, min: 0.1 },
        { key: "ekDirenc_m2K_W", label: "Panjur/Perde Ek Direnci ΔR (m²K/W)", type: "number", step: 0.05, min: 0 },
        { key: "kapaliSaat_gun", label: "Günlük Kapalı Süre (saat)", type: "number", step: 1, min: 0 },
        { key: "dereceGun_Kgun", label: "Yıllık Derece-Gün (K·gün)", type: "number", step: 100, min: 0 },
        { key: "enerjiFiyati_TL_kWh", label: "Enerji Fiyatı (₺/kWh)", type: "number", step: 0.1, min: 0 },
        { key: "yatirim_TL", label: "Yatırım (₺)", type: "number", step: 500, min: 0 },
      ]}
      defaults={{ pencereAlani_m2: 4, mevcutU_W_m2K: 2.8, ekDirenc_m2K_W: 0.2, kapaliSaat_gun: 10, dereceGun_Kgun: 2500, enerjiFiyati_TL_kWh: 2, yatirim_TL: 3000 }}
      mainUnit={"kWh/yıl"}
      mainValueKey={"yillikTasarruf_kWh"}
      mainDecimals={0}
      intermediateLabels={{
        "gece_U_W_m2K": "Gece U değeri (W/m²K)",
        "U_iyilesmesi_orani": "U iyileşme oranı",
        "yillik_tasarruf_TL": "Yıllık tasarruf (₺)",
        "geri_odeme_yil": "Geri ödeme (yıl)",
      }}
    />
  );
}
