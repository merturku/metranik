"use client";

import { evHavuzOrtusuTasarrufu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvHavuzOrtusuTasarrufuPage() {
  return (
    <CalcPage
      module={evHavuzOrtusuTasarrufu}
      standardsLabel={"Enerji dengesi; ASHRAE Natatoriums"}
      description={"Havuz örtüsünün buharlaşma ısı kaybını azaltarak sağladığı enerji, su ve para tasarrufunu ve geri ödeme süresini hesaplar."}
      formula={"E = q·A·h·gün·etkinlik/1000;  su = E·3,6·10⁶/hfg"}
      engineeringNote={"Buharlaşma ısı kaybı q (W/m²) açık havuz için su/hava sıcaklığına bağlıdır (Kapalı Havuz Buharlaşma modülüyle hesaplayabilirsiniz). Örtü etkinliği genellikle %0,8–0,95 alınır. Ortam ve kullanım koşullarına göre değişir; sonuç tahmindir."}
      fields={[
        { key: "yuzeyAlani_m2", label: "Havuz Yüzey Alanı (m²)", type: "number", step: 1, min: 1 },
        { key: "buharlasmaIsiKaybi_Wm2", label: "Buharlaşma Isı Kaybı q (W/m²)", type: "number", step: 10, min: 1 },
        { key: "ortuSuresi_saatGun", label: "Örtülü Süre (saat/gün)", type: "number", step: 1, min: 0 },
        { key: "kullanimGunu", label: "Kullanım Günü (gün/yıl)", type: "number", step: 10, min: 1 },
        { key: "ortuEtkinligi", label: "Örtü Etkinliği (0–1)", type: "number", step: 0.05, min: 0 },
        { key: "isitmaVerimi", label: "Isıtma Verimi (0–1)", type: "number", step: 0.05, min: 0.1 },
        { key: "enerjiFiyati_TLkWh", label: "Enerji Fiyatı (₺/kWh)", type: "number", step: 0.1, min: 0 },
        { key: "ortuMaliyeti_TL", label: "Örtü Maliyeti (₺)", type: "number", step: 500, min: 0 },
      ]}
      defaults={{ yuzeyAlani_m2: 32, buharlasmaIsiKaybi_Wm2: 150, ortuSuresi_saatGun: 12, kullanimGunu: 200, ortuEtkinligi: 0.9, isitmaVerimi: 0.9, enerjiFiyati_TLkWh: 2, ortuMaliyeti_TL: 10000 }}
      mainUnit={"kWh/yıl"}
      mainValueKey={"yillikEnerjiTasarrufu_kWh"}
      mainDecimals={0}
      intermediateLabels={{
        "yakit_tasarrufu_kWh": "Yakıt tasarrufu (kWh)",
        "tasarruf_edilen_su_m3": "Tasarruf edilen su (m³)",
        "yillik_para_tasarrufu_TL": "Yıllık tasarruf (₺)",
        "geri_odeme_yil": "Geri ödeme (yıl)",
      }}
    />
  );
}
